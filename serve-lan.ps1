#requires -Version 5.1
[CmdletBinding(DefaultParameterSetName = 'Lan')]
param(
    [ValidateRange(1024, 65535)]
    [int]$Port = 8080,
    [Parameter(ParameterSetName = 'Lan')]
    [string]$Address,
    [Parameter(Mandatory, ParameterSetName = 'LocalTest')]
    [switch]$Loopback
)

$ErrorActionPreference = 'Stop'

function Test-PrivateIPv4([Net.IPAddress]$IP) {
    if ($IP.AddressFamily -ne [Net.Sockets.AddressFamily]::InterNetwork) { return $false }
    $b = $IP.GetAddressBytes()
    return ($b[0] -eq 10 -or ($b[0] -eq 172 -and $b[1] -ge 16 -and $b[1] -le 31) -or
        ($b[0] -eq 192 -and $b[1] -eq 168))
}

function Test-SameSubnet([Net.IPAddress]$Other, [Net.IPAddress]$Local, [Net.IPAddress]$Mask) {
    $otherBytes = $Other.GetAddressBytes()
    $localBytes = $Local.GetAddressBytes()
    $maskBytes = $Mask.GetAddressBytes()
    for ($i = 0; $i -lt 4; $i++) {
        if (($otherBytes[$i] -band $maskBytes[$i]) -ne ($localBytes[$i] -band $maskBytes[$i])) {
            return $false
        }
    }
    return $true
}

function Get-LanAddress {
    foreach ($nic in [Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces()) {
        if ($nic.OperationalStatus -ne 'Up') { continue }
        $props = $nic.GetIPProperties()
        foreach ($unicast in $props.UnicastAddresses) {
            if (!(Test-PrivateIPv4 $unicast.Address) -or !$unicast.IPv4Mask -or
                $unicast.IPv4Mask.Equals([Net.IPAddress]::Any)) { continue }
            $hasGateway = $false
            foreach ($gateway in $props.GatewayAddresses) {
                if ($gateway.Address.AddressFamily -eq 'InterNetwork' -and
                    !$gateway.Address.Equals([Net.IPAddress]::Any) -and
                    (Test-SameSubnet $gateway.Address $unicast.Address $unicast.IPv4Mask)) {
                    $hasGateway = $true
                    break
                }
            }
            [pscustomobject]@{
                IP = $unicast.Address
                Mask = $unicast.IPv4Mask
                HomeCandidate = $hasGateway -and $nic.NetworkInterfaceType -in ('Ethernet', 'Wireless80211', 'GigabitEthernet', 'FastEthernetT', 'FastEthernetFx')
            }
        }
    }
}

function Send-Response($Stream, [string]$Status, $File, [bool]$HeadOnly = $false) {
    $headers = "HTTP/1.1 $Status`r`nConnection: close`r`nCache-Control: no-store`r`n" +
        "X-Content-Type-Options: nosniff`r`nX-Frame-Options: DENY`r`nReferrer-Policy: no-referrer`r`n"
    if ($Status -eq '405 Method Not Allowed') { $headers += "Allow: GET, HEAD`r`n" }
    if ($null -ne $File) {
        $headers += "Content-Type: $($File.Type)`r`nContent-Length: $($File.Bytes.Length)`r`n`r`n"
    } else {
        $headers += "Content-Length: 0`r`n`r`n"
    }
    $bytes = [Text.Encoding]::ASCII.GetBytes($headers)
    $Stream.Write($bytes, 0, $bytes.Length)
    if ($null -ne $File -and !$HeadOnly) {
        $Stream.Write($File.Bytes, 0, $File.Bytes.Length)
    }
}

function Serve-Client($Client, $Files, [string]$ExpectedHost) {
    $stream = $Client.GetStream()
    $stream.WriteTimeout = 1500
    $buffer = New-Object byte[] 2048
    $clock = [Diagnostics.Stopwatch]::StartNew()
    $header = ''
    $end = -1
    while ($end -lt 0 -and $header.Length -lt 16384) {
        $remaining = 3000 - $clock.ElapsedMilliseconds
        if ($remaining -le 0) { return }
        $stream.ReadTimeout = [int]$remaining
        $read = $stream.Read($buffer, 0, [Math]::Min($buffer.Length, 16384 - $header.Length))
        if ($read -eq 0) { return }
        $start = [Math]::Max(0, $header.Length - 3)
        $header += $wireEncoding.GetString($buffer, 0, $read)
        $end = $header.IndexOf("`r`n`r`n", $start, [StringComparison]::Ordinal)
    }
    if ($end -lt 0) { Send-Response $stream '431 Request Header Fields Too Large' $null; return }

    $lines = $header.Substring(0, $end) -split '\r\n'
    if ($lines[0] -cnotmatch '^([A-Za-z0-9!#$%&''*+.^_`|~-]{1,32}) ([\x21-\x7e]{1,2048}) HTTP/1\.[01]\z') {
        Send-Response $stream '400 Bad Request' $null
        return
    }
    $method = $Matches[1]
    $target = $Matches[2]
    $requestHost = $null
    $hasLength = $false
    for ($i = 1; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -cnotmatch '^([A-Za-z0-9!#$%&''*+.^_`|~-]+):([\t\x20-\x7e\x80-\xff]*)\z') {
            Send-Response $stream '400 Bad Request' $null
            return
        }
        switch ($Matches[1]) {
            'Host' {
                if ($null -ne $requestHost) { Send-Response $stream '400 Bad Request' $null; return }
                $requestHost = $Matches[2].Trim(" `t".ToCharArray())
            }
            'Transfer-Encoding' { Send-Response $stream '400 Bad Request' $null; return }
            'Content-Length' {
                if ($hasLength -or $Matches[2].Trim(" `t".ToCharArray()) -cne '0') {
                    Send-Response $stream '400 Bad Request' $null
                    return
                }
                $hasLength = $true
            }
        }
    }
    # Require the printed IP and port as Host, not an arbitrary DNS name.
    if ($requestHost -cne $ExpectedHost) { Send-Response $stream '400 Bad Request' $null; return }
    if ($method -cne 'GET' -and $method -cne 'HEAD') { Send-Response $stream '405 Method Not Allowed' $null; return }

    $file = $null
    if (!$Files.TryGetValue($target, [ref]$file)) { Send-Response $stream '404 Not Found' $null; return }
    Send-Response $stream '200 OK' $file ($method -ceq 'HEAD')
}

$listener = $null
try {
    if ($Loopback) {
        $bindIP = [Net.IPAddress]::Loopback
    } else {
        $candidates = @(Get-LanAddress)
        if ($Address) {
            $selected = @($candidates | Where-Object { $_.IP.IPAddressToString -ceq $Address })
        } else {
            $selected = @($candidates | Where-Object HomeCandidate)
        }
        if ($selected.Count -ne 1) {
            if ($candidates.Count -gt 0) {
                $choices = ($candidates | ForEach-Object { $_.IP.IPAddressToString }) -join ', '
                throw "Select exactly one active home IPv4 address with -Address. Available private IPv4: $choices"
            }
            throw 'No active private IPv4 address found. Connect the PC to your home network first.'
        }
        $bindIP = $selected[0].IP
        $bindMask = $selected[0].Mask
    }

    $fileTypes = @{
        'index.html' = 'text/html; charset=utf-8'
        'app.js' = 'text/javascript; charset=utf-8'
        'dish-photos.js' = 'text/javascript; charset=utf-8'
        'prices.js' = 'text/javascript; charset=utf-8'
        'prices-5ka-magnit.js' = 'text/javascript; charset=utf-8'
        'prices-magnit-search.js' = 'text/javascript; charset=utf-8'
        'prices-magnit-extra.js' = 'text/javascript; charset=utf-8'
        'prices-dixy-vkusvill.js' = 'text/javascript; charset=utf-8'
        'recipe-sources.js' = 'text/javascript; charset=utf-8'
        'recipes.js' = 'text/javascript; charset=utf-8'
        'recipes-home.js' = 'text/javascript; charset=utf-8'
        'recipes-sources-new.js' = 'text/javascript; charset=utf-8'
        'styles.css' = 'text/css; charset=utf-8'
        'styles-overrides.css' = 'text/css; charset=utf-8'
        'styles-overhaul.css' = 'text/css; charset=utf-8'
        'styles-photos.css' = 'text/css; charset=utf-8'
    }

    # Load a fixed snapshot before opening the socket; no request is mapped to a disk path.
    foreach ($dir in @($PSScriptRoot, (Join-Path $PSScriptRoot 'assets'), (Join-Path $PSScriptRoot 'assets/dishes'))) {
        $item = Get-Item -LiteralPath $dir -Force
        if (!$item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
            throw "Not a regular directory: $dir"
        }
    }
    $photoDir = Join-Path $PSScriptRoot 'assets/dishes'
    foreach ($photo in Get-ChildItem -LiteralPath $photoDir -File) {
        if ($photo.Name -cmatch '^[a-z0-9][a-z0-9-]*\.(jpg|jpeg|webp)$') {
            $fileTypes["assets/dishes/$($photo.Name)"] = if ($photo.Extension -eq '.webp') { 'image/webp' } else { 'image/jpeg' }
        }
    }
    $files = [Collections.Generic.Dictionary[string, object]]::new([StringComparer]::Ordinal)
    foreach ($name in $fileTypes.Keys) {
        $item = Get-Item -LiteralPath (Join-Path $PSScriptRoot $name) -Force
        if ($item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) -or
            $item.Length -gt 8MB) { throw "Not a regular site file of at most 8 MiB: $name" }
        $files.Add("/$name", @{ Type = $fileTypes[$name]; Bytes = [IO.File]::ReadAllBytes($item.FullName) })
    }
    $files.Add('/', $files['/index.html'])
    $wireEncoding = [Text.Encoding]::GetEncoding(28591)
    $siteHost = '{0}:{1}' -f $bindIP, $Port
    $listener = [Net.Sockets.TcpListener]::new($bindIP, $Port)
    $listener.ExclusiveAddressUse = $true
    $listener.Start(16)
    Write-Host "Open http://$siteHost/ in the browser. Ctrl+C or close this window to stop."
    if (!$Loopback) {
        Write-Host 'Trusted home network only. No firewall changes or port forwarding.'
    }

    while ($true) {
        if (!$listener.Pending()) { Start-Sleep -Milliseconds 50; continue }
        $client = $listener.AcceptTcpClient()
        try {
            $peer = $client.Client.RemoteEndPoint.Address
            if ($Loopback -or ((Test-PrivateIPv4 $peer) -and (Test-SameSubnet $peer $bindIP $bindMask))) {
                Serve-Client $client $files $siteHost
            }
        } catch [IO.IOException], [Net.Sockets.SocketException] {
            # Timeouts and disconnected clients are normal. Do not log requests.
        } finally {
            $client.Close()
        }
    }
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
} finally {
    if ($null -ne $listener) { $listener.Stop() }
}
