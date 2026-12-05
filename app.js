(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const products = {
    oats:['Овсяные хлопья'], milk:['Молоко','мл'], egg:['Яйца','шт.'], yogurt:['Натуральный йогурт'], cottage:['Творог'], chicken:['Куриное филе'], turkey:['Филе индейки'], beef:['Говядина'], fish:['Филе белой рыбы'], salmon:['Лосось'], rice:['Рис'], buckwheat:['Гречка'], pasta:['Пшеничные макароны без яиц'], potato:['Картофель'], carrot:['Морковь'], onion:['Репчатый лук'], tomato:['Помидоры'], cucumber:['Огурцы'], pepper:['Сладкий перец'], cabbage:['Капуста'], broccoli:['Брокколи'], apple:['Яблоки'], banana:['Бананы'], orange:['Апельсины'], berries:['Ягоды'], bread:['Пшеничный хлеб'], flour:['Пшеничная мука'], oil:['Подсолнечное масло','мл'], sourcream:['Сметана'], cheese:['Твёрдый сыр'], beans:['Консервированная фасоль'], lentils:['Красная чечевица'], chickpeas:['Консервированный нут'], tuna:['Тунец в собственном соку'], passata:['Томатная пассата'], kefir:['Кефир','мл'], greens:['Зелень (петрушка или укроп)'], lemon:['Лимон'], honey:['Мёд'], nuts:['Орехи (например, грецкие)'], mushrooms:['Шампиньоны'], butter:['Сливочное масло'], zucchini:['Кабачок'], bulgur:['Булгур'], garlic:['Чеснок'], soy:['Соевый соус','мл'], corn:['Консервированная кукуруза'], avocado:['Авокадо'], spinach:['Шпинат'], raisins:['Изюм'], cinnamon:['Корица'], bakingpowder:['Разрыхлитель'], semolina:['Манная крупа'], salt:['Соль'], blackpepper:['Чёрный перец'], paprika:['Паприка сладкая'], mustard:['Горчица'], sugar:['Сахар'],
    ...Object.fromEntries(Object.entries(window.RECIPE_PRODUCTS || {}).map(([id,[label,,unit]])=>[id,[label,unit]]))
  };
  const {groups, norm, termMatches, normalizeRestrictions, labels, createMatcher} = window.PLATE_RULES;
  const {compile} = createMatcher(products);
  const mealLabels = { breakfast:'Завтрак', lunch:'Обед', dinner:'Ужин', snack:'Перекус' };
  const mealTimes = { breakfast:'08:00', lunch:'13:00', dinner:'19:00', snack:'16:00' };
  const equipmentLabels = { stove:'плита', oven:'духовка', microwave:'СВЧ', multicooker:'мультиварка', blender:'блендер', waffleiron:'вафельница', none:'без готовки' };
  const dayLabels = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
  const dayShort = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
  const photoInfo = r => r.photo || window.DISH_PHOTOS?.[r.id];
  const recipes = (window.RECIPES || []).filter(r => photoInfo(r)?.src);
  const byId = Object.fromEntries(recipes.map(r => [r.id, r]));
  const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const persist = (key, data) => { try { localStorage.setItem(key, JSON.stringify(data)); } catch {} };
  const saved = load('plate-state', {});
  const state = {
    adults:Number.isInteger(saved.adults) && saved.adults >= 1 && saved.adults <= 6 ? saved.adults : 2,
    child:saved.child === true,
    meals:Object.keys(mealLabels).filter(m=>Array.isArray(saved.meals) && saved.meals.includes(m)),
    restrictions:normalizeRestrictions(saved.restrictions),
    plan:Array.isArray(saved.plan) ? saved.plan : [],
    personalized:saved.personalized ?? (Array.isArray(saved.plan) && saved.plan.length > 0)
  };
  if (!state.meals.length) state.meals = ['breakfast','lunch','dinner'];
  const legacyDiets = {pescatarian:['meat'],vegetarian:['meat','fish','seafood'],vegan:['meat','fish','seafood','milk','egg','honey']};
  for (const id of legacyDiets[saved.diet] || []) {
    const group = id === 'meat' ? 'dislike' : 'allergy';
    if (!state.restrictions[group].includes(id)) state.restrictions[group].push(id);
  }
  let compatible = compile(state.restrictions);
  const save = () => persist('plate-state',state);
  let view = 'overview', day = 0, filter = 'all', wizardStep = 0, draft, restrictionsOnly = false, wizardReturn = 'overview', modalTrigger;
  const num = n => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const name = id => products[id]?.[0] || id;
  const mealsFor = r => [].concat(r.meal);
  const timing = mins => mins < 60 ? `${mins} мин` : `${Math.floor(mins/60)} ч${mins%60 ? ` ${mins%60} мин` : ''}`;
  const technique = r => r.equipment.map(e => equipmentLabels[e] || e).join(' · ');
  const energies = {
    oats:370,milk:60,egg:72,yogurt:65,cottage:120,chicken:120,turkey:115,beef:200,fish:85,salmon:208,rice:350,buckwheat:343,pasta:355,potato:77,carrot:41,onion:40,tomato:18,cucumber:15,pepper:27,cabbage:25,broccoli:34,apple:52,banana:89,orange:47,berries:47,bread:250,flour:364,oil:815,sourcream:160,cheese:350,beans:110,lentils:350,chickpeas:140,tuna:115,passata:29,kefir:53,greens:36,lemon:29,honey:304,nuts:600,mushrooms:22,butter:748,zucchini:17,bulgur:342,garlic:149,soy:53,corn:86,avocado:160,spinach:23,raisins:299,cinnamon:247,bakingpowder:53,semolina:350,salt:0,blackpepper:251,paprika:282,mustard:65,sugar:400,
    ...Object.fromEntries(Object.entries(window.RECIPE_PRODUCTS || {}).map(([id,[,energy]])=>[id,energy]))
  };
  const calories = new Map(recipes.map(r => [r, Math.round(Object.entries(r.ingredients).reduce((sum,[id,q]) => sum + q * (energies[id] ?? 0) / (String(products[id]?.[1]).startsWith('шт') ? 1 : 100),0))]));
  const kcalLabel = r => `≈ ${calories.get(r)} ккал / порция`;
  const portionFactor = () => state.adults + (state.child ? 0.6 : 0);
  const byName = (a,b) => a.name.localeCompare(b.name,'ru');
  const searchable = new Map(recipes.map(r => [r, norm(`${r.name} ${Object.keys(r.ingredients).map(name).join(' ')}`)]));
  const matchesSearch = (r,q) => !q || searchable.get(r).includes(q) || termMatches(searchable.get(r),q);
  const restrictionSummary = () => {
    const excluded=labels(state.restrictions);
    return excluded.length ? `Исключено: ${excluded.join(', ')}` : 'Ограничения не выбраны';
  };
  function toast(text) {
    $('#toast').textContent = text; $('#toast').classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => $('#toast').classList.remove('show'),2800);
  }
  function go(target) {
    closeModal(false); view = target;
    $$('.view').forEach(el => el.classList.toggle('active',el.id === target+'View'));
    $$('.nav-link').forEach(el => {
      const active=el.dataset.view===target;
      el.classList.toggle('active',active);
      if(active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    });
    window.scrollTo({top:0,behavior:'instant'});
    if(target==='overview') renderHero();
    if(target==='plan') renderPlan();
    if(target==='catalog') renderCatalog();
  }
  const matchesMeal = (r,m) => !!r && mealsFor(r).includes(m) && compatible(r);
  function makePlan(previous = []) {
    const pools=Object.fromEntries(state.meals.map(m=>[m,recipes.filter(r=>matchesMeal(r,m))]));
    const used=new Map();
    function mark(r) { used.set(r.id,(used.get(r.id)||0)+1); }
    state.plan=dayLabels.map((_,d)=>Object.fromEntries(state.meals.map(m=>{
      const r=byId[previous[d]?.[m]];
      if (matchesMeal(r,m)) { mark(r); return [m,r.id]; }
      return [m,null];
    })));
    const order=[...state.meals].sort((a,b)=>pools[a].length-pools[b].length);
    for (let d=0; d<dayLabels.length; d++) for (const m of order) {
      if (state.plan[d][m]) continue;
      let best, top=-Infinity;
      pools[m].forEach((r,j)=>{
        const sameDay=Object.values(state.plan[d]).includes(r.id);
        const adjacent=[state.plan[d-1],state.plan[d+1]].some(row=>row && Object.values(row).includes(r.id));
        const score=-(used.get(r.id)||0)*10-(sameDay?6:0)-(adjacent?2:0)+((j*31+d*37+order.indexOf(m)*47+j*d*13)%101)/101;
        if (score>top) { top=score; best=r; }
      });
      if (best) { state.plan[d][m]=best.id; mark(best); }
    }
  }
  const weeksRecipes = () => state.plan.flatMap(d => state.meals.map(m => byId[d?.[m]]).filter(Boolean));
  const image = (r, cls = '') => `<span class="dish-art ${cls}"><img loading="${cls==='catalog-image'||cls==='swap-thumb'?'lazy':'eager'}" src="${esc(photoInfo(r).src)}" alt="${cls==='modal-photo'?esc(r.name):''}" decoding="async"></span>`;
  function renderHero() {
    const hero=$('#heroDish');
    const r=[byId['shakshuka-pepper'],...recipes].find(r=>r && compatible(r));
    hero.hidden=!r;
    if (!r) return;
    const photo=photoInfo(r);
    $('img',hero).src=photo.src; $('img',hero).alt=r.name;
    $('.art-caption span',hero).textContent=r.name;
    const link=$('.hero-photo-credit',hero);
    link.href=photo.source || r.source; link.hidden=!photo.source && !r.source;
  }
  function renderPlan() {
    $('#planModeLabel').textContent=state.personalized?'твоя неделя':'пример меню';
    $('#planSummary').textContent=`7 дней · ${state.meals.map(m=>mealLabels[m].toLowerCase()).join(', ')} · взрослых: ${state.adults}${state.child?' + детская порция':''}`;
    $('#planRestrictions').textContent=restrictionSummary();
    $('#dayTabs').innerHTML=dayShort.map((label,i)=>`<button class="day-tab ${day===i?'active':''}" data-day="${i}" aria-label="${dayLabels[i]}" aria-pressed="${day===i}">${label}<strong>${i+1}</strong></button>`).join('');
    $$('.day-tab').forEach(b=>b.onclick=()=>{day=+b.dataset.day;renderPlan();$(`.day-tab[data-day="${day}"]`).focus({preventScroll:true});});
    const meals=state.meals.filter(m=>filter==='all'||filter===m);
    $('#dayPlan').innerHTML=meals.map(m=>{
      const r=byId[state.plan[day]?.[m]];
      return `<article class="meal-row"><div class="meal-time">${mealLabels[m]}<b>${mealTimes[m]}</b></div>${r?`<button class="meal-main recipe-open" data-recipe="${esc(r.id)}">${image(r,'meal-thumb')}<span><strong>${esc(r.name)}</strong><small>${timing(r.minutes)} · ${esc(technique(r))} · ${kcalLabel(r)}</small></span></button><button class="secondary-btn swap-btn" data-swap="${m}" aria-label="Заменить блюдо: ${esc(r.name)}">↻ Заменить</button>`:'<p>Для этого приёма пищи нет рецептов с выбранными ограничениями.</p>'}</article>`;
    }).join('') || '<p class="empty-state">Этот приём пищи не включён в план.</p>';
    $$('[data-recipe]',$('#dayPlan')).forEach(b=>b.onclick=()=>openRecipe(b.dataset.recipe,true));
    $$('[data-swap]',$('#dayPlan')).forEach(b=>b.onclick=()=>openSwap(day,b.dataset.swap));
    const week=weeksRecipes();
    $('#statMeals').textContent=week.length;
    $('#statTime').textContent=timing(week.reduce((sum,r)=>sum+r.minutes,0));
  }
  function renderPrintWeek() {
    $('#printWeek').innerHTML=state.plan.map((row,d)=>`<section class="print-day"><h2>${dayLabels[d]}</h2><ul>${state.meals.map(m=>{
      const r=byId[row[m]];
      return `<li><b>${mealLabels[m]}:</b> ${r?`${esc(r.name)} · ${timing(r.minutes)}`:'нет подходящего рецепта'}</li>`;
    }).join('')}</ul></section>`).join('');
  }
  function openSwap(d,m) {
    const current=byId[state.plan[d]?.[m]];
    const pool=recipes.filter(r=>r!==current && matchesMeal(r,m));
    showModal(`<span class="eyebrow">${dayShort[d]} · ${mealLabels[m]}</span><h2 id="modalTitle">Заменить блюдо</h2><p class="modal-meta">Сейчас в меню: ${esc(current.name)}. Варианты учитывают твои ограничения.</p><div class="swap-tools"><label class="search-box"><input id="swapSearch" aria-label="Поиск блюда или продукта" placeholder="Поиск блюда или продукта"></label><div class="select-wrap"><select id="swapSort" aria-label="Сортировка"><option value="default">По умолчанию</option><option value="quick">Сначала быстрые</option><option value="name">По названию</option></select></div></div><div class="swap-list" id="swapList"></div>`);
    function draw() {
      const query=norm($('#swapSearch').value), sort=$('#swapSort').value;
      const options=pool.filter(r=>matchesSearch(r,query));
      if (sort==='quick') options.sort((a,b)=>a.minutes-b.minutes || byName(a,b));
      else if (sort==='name') options.sort(byName);
      $('#swapList').innerHTML=options.map(r=>`<div class="swap-option">${image(r,'swap-thumb')}<div><strong>${esc(r.name)}</strong><small>${timing(r.minutes)} · ${esc(technique(r))} · ${kcalLabel(r)}</small></div><button class="secondary-btn" data-pick="${esc(r.id)}" aria-label="Выбрать: ${esc(r.name)}">Выбрать</button></div>`).join('') || '<p class="empty-state">Нет подходящих рецептов. Попробуй изменить запрос или настройки питания.</p>';
      $$('[data-pick]',$('#swapList')).forEach(b=>b.onclick=()=>{
        const selected=options.find(r=>r.id===b.dataset.pick);
        if (!matchesMeal(selected,m)) return;
        state.plan[d][m]=selected.id;
        state.personalized=true;
        closeModal(false); save(); renderPlan();
        $(`[data-swap="${m}"]`)?.focus(); toast('Блюдо заменено.');
      });
    }
    $('#swapSearch').oninput=draw; $('#swapSort').onchange=draw; draw();
  }
  const hostFor = url => { try { return new URL(url).hostname.replace(/^(www|gotovim)\./,''); } catch { return ''; } };
  const sourceNames = {'gastronom.ru':'Гастрономъ','iamcook.ru':'Аймкук','say7.info':'Say7','russianfood.com':'RussianFood','povar.ru':'Повар.ру','food.ru':'Food.ru','edimdoma.ru':'Едим Дома','eda.ru':'Еда.ру','1000.menu':'1000.menu'};
  const sourceFor = r => hostFor(r.source || photoInfo(r).source);
  const catalogSources=[...new Set(recipes.map(sourceFor).filter(Boolean))].sort((a,b)=>(sourceNames[a] || a).localeCompare(sourceNames[b] || b,'ru'));
  for (const host of catalogSources) $('#catalogSource').add(new Option(sourceNames[host] || host,host));
  function renderCatalog() {
    const query=norm($('#recipeSearch').value), meal=$('#mealFilter').value, equipment=$('#equipmentFilter').value, sort=$('#catalogSort').value, source=$('#catalogSource').value;
    const list=recipes.filter(r=>compatible(r) && (source==='all'||sourceFor(r)===source) && (meal==='all'||mealsFor(r).includes(meal)) && (equipment==='all'||r.equipment.includes(equipment)) && matchesSearch(r,query));
    if (sort==='new') list.sort((a,b)=>recipes.indexOf(b)-recipes.indexOf(a));
    else if (sort==='quick') list.sort((a,b)=>a.minutes-b.minutes || byName(a,b));
    else if (sort==='name') list.sort(byName);
    else if (sort==='asc'||sort==='desc') list.sort((a,b)=>(sort==='asc'?1:-1)*(calories.get(a)-calories.get(b)) || byName(a,b));
    $('#catalogRestrictions').textContent=restrictionSummary();
    $('#recipeCount').textContent=list.length;
    $('#recipeCountLabel').innerHTML=list.length===recipes.length?'рецептов<br>в коллекции':`из ${recipes.length}<br>рецептов`;
    $('#catalogGrid').innerHTML=list.map(r=>`<button class="recipe-card" data-recipe="${esc(r.id)}"><span class="recipe-cover">${image(r,'catalog-image')}<b>${timing(r.minutes)}</b></span><span class="recipe-info"><span class="tag">${mealsFor(r).map(m=>mealLabels[m]).join(' · ')}</span><strong>${esc(r.name)}</strong><small>${esc(technique(r))} · ${kcalLabel(r)}</small></span></button>`).join('') || '<p class="empty-state">Нет подходящих рецептов. Попробуй изменить запрос или проверить ограничения.</p>';
    $$('[data-recipe]',$('#catalogGrid')).forEach(b=>b.onclick=()=>openRecipe(b.dataset.recipe));
  }
  function showModal(content) {
    modalTrigger=document.activeElement;
    $('#modalBody').innerHTML=content;
    $('#recipeModal').classList.add('open');
    $('.recipe-modal').scrollTop=0;
    $('#modalClose').focus();
  }
  function closeModal(restore = true) {
    if (!$('#recipeModal').classList.contains('open')) return;
    $('#recipeModal').classList.remove('open');
    if (restore) modalTrigger?.focus();
  }
  const validLink = u => typeof u==='string' && /^https:\/\/[^\s]+$/.test(u) && hostFor(u);
  function openRecipe(id, fromPlan = false) {
    const r=byId[id]; if(!r || !compatible(r)) return;
    const photo=photoInfo(r);
    const references=[...new Set([r.source,...(window.RECIPE_SOURCES?.[id] || [])].filter(validLink))];
    const scale=fromPlan ? portionFactor() : 1;
    const license=validLink(photo.license)?`<a href="${esc(photo.license)}" target="_blank" rel="noopener noreferrer">Лицензия ↗</a>`:esc(photo.license);
    const credit=validLink(photo.source)?`<p class="reference-links"><a href="${esc(photo.source)}" target="_blank" rel="noopener noreferrer">Источник фотографии ↗</a>${photo.author || photo.label ? ` · ${esc(photo.author || photo.label)}` : ''}${license ? ` · ${license}` : ''}</p>`:'';
    showModal(`${image(r,'modal-photo')}<span class="eyebrow">${mealsFor(r).map(m=>mealLabels[m]).join(' · ')} · ${timing(r.minutes)}</span><h2 id="modalTitle">${esc(r.name)}</h2><p class="modal-meta">${esc(technique(r))} · ${kcalLabel(r)}<br>${fromPlan?'Список ингредиентов пересчитан на выбранные порции. Пропорции в шагах указаны для одной взрослой порции.':'Ингредиенты и шаги для одной взрослой порции.'}</p><div class="modal-columns"><div><h4>Ингредиенты</h4><ul>${Object.entries(r.ingredients).map(([id,q])=>`<li>${esc(name(id))} — ${num(q*scale)} ${esc(products[id]?.[1] || 'г')}</li>`).join('')}</ul></div><div><h4>Как готовить</h4><ol>${r.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div></div>${references.length?`<div class="reference-links"><strong>Рецепты для вдохновения:</strong> ${references.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(sourceNames[hostFor(u)] || hostFor(u))} ↗</a>`).join(' ')}</div>`:''}${credit}`);
  }

  const steps=[
    ['Порции','На сколько человек готовим?','Количество порций меняет объём ингредиентов в рецептах из недельного меню.'],
    ['Приёмы пищи','Что готовим в течение дня?','Выбери один или несколько вариантов.'],
    ['Ограничения','Аллергии и ограничения','Отметь продукты, которые не должны попадать в каталог, недельное меню и варианты замены.']
  ];
  function startWizard(onlyRestrictions = false) {
    wizardReturn=view; restrictionsOnly=onlyRestrictions; wizardStep=onlyRestrictions?steps.length-1:0;
    draft={adults:state.adults,child:state.child,meals:[...state.meals],restrictions:normalizeRestrictions(state.restrictions)};
    go('wizard'); renderWizard(); $('#wizardHeading').focus({preventScroll:true});
  }
  const choice=(key,label,icon,selected)=>`<button class="choice-card ${selected?'selected':''}" data-choice="${key}" aria-pressed="${selected}">${icon?`<span class="choice-icon" aria-hidden="true">${icon}</span>`:''}<strong>${label}</strong></button>`;
  function renderWizard() {
    const [badge,title,sub]=steps[wizardStep];
    $('#wizardProgress').hidden=restrictionsOnly;
    $('#wizardStepLabel').textContent=`Шаг ${wizardStep+1} из ${steps.length}`;
    $('#progressBar').innerHTML=steps.map((_,i)=>`<i class="${i<=wizardStep?'filled':''}"></i>`).join('');
    const final=wizardStep===steps.length-1;
    let body=`<div class="wizard-content-title"><span class="eyebrow">${badge}</span><h2 id="wizardHeading" tabindex="-1">${title}</h2><p>${sub}</p></div>`;
    if (wizardStep===0) body+=`<div class="range-wrap"><label class="simple-form">Взрослых: <strong id="peopleValue">${draft.adults}</strong><input id="peopleRange" type="range" min="1" max="6" value="${draft.adults}"></label><label class="toggle-row"><span>Добавить одну детскую порцию</span><input id="childToggle" type="checkbox" ${draft.child?'checked':''}></label></div>`;
    if (wizardStep===1) body+=`<div class="choice-grid">${Object.entries(mealLabels).map(([k,label])=>choice(k,label,'',draft.meals.includes(k))).join('')}</div>`;
    if (final) body+=`<div class="restriction-section">${Object.entries(groups).map(([group,items])=>`<h3 class="restriction-heading">${group==='allergy'?'Аллергии и непереносимость':'Не люблю'}</h3><div class="restriction-grid" data-group="${group}">${items.map(([k,label,icon])=>choice(k,label,icon,draft.restrictions[group].includes(k))).join('')}</div>`).join('')}<form class="custom-restriction" id="restrictionForm"><label for="customRestriction">Свой стоп-список</label><div><input id="customRestriction" placeholder="Например, морковь, сельдерей" maxlength="160" list="productChoices" required><button type="submit" aria-label="Добавить в стоп-список">+</button></div><datalist id="productChoices">${Object.values(products).map(([label])=>`<option value="${esc(label)}"></option>`).join('')}</datalist></form><div class="stop-chips">${draft.restrictions.custom.map((entry,i)=>`<button class="filter-pill" data-remove-stop="${i}" aria-label="Убрать: ${esc(entry.label)}">${esc(entry.label)} ×</button>`).join('')}</div><p class="restriction-warning">Фильтр проверяет состав, указанный в рецепте. При аллергии всегда сверяй состав и предупреждения о следах аллергенов на упаковке; при готовке учитывай контакт с другими продуктами.</p></div>`;
    body+=`<div class="wizard-footer"><button class="primary-btn" id="wizardNext" ${wizardStep===1&&!draft.meals.length?'disabled':''}>${final?(restrictionsOnly?'Сохранить ограничения':'Собрать меню'):'Далее'} <span>→</span></button></div>`;
    $('#wizardContent').innerHTML=body;
    $$('.choice-card').forEach(b=>b.onclick=()=>{
      const key=b.dataset.choice, group=b.closest('[data-group]')?.dataset.group;
      const current=group?draft.restrictions[group]:draft.meals, selected=!current.includes(key);
      const updated=selected?[...current,key]:current.filter(id=>id!==key);
      if (group) draft.restrictions[group]=updated;
      else { draft.meals=Object.keys(mealLabels).filter(m=>updated.includes(m)); $('#wizardNext').disabled=!draft.meals.length; }
      b.classList.toggle('selected',selected); b.setAttribute('aria-pressed',String(selected));
    });
    $('#peopleRange')?.addEventListener('input',e=>{draft.adults=+e.target.value;$('#peopleValue').textContent=draft.adults;});
    $('#childToggle')?.addEventListener('change',e=>draft.child=e.target.checked);
    const field=$('#customRestriction');
    const addStop=()=>{
      for (const label of (field?.value || '').split(/[,;\n]+/).map(s=>s.trim()).filter(s=>/[\p{L}\p{N}]/u.test(s))) {
        const id=Object.keys(products).find(id=>norm(name(id))===norm(label));
        if (!draft.restrictions.custom.some(entry=>norm(entry.label)===norm(label))) draft.restrictions.custom.push({id,label});
      }
    };
    if (field) $('#restrictionForm').onsubmit=e=>{e.preventDefault();addStop();renderWizard();$('#customRestriction').focus({preventScroll:true});};
    $$('[data-remove-stop]').forEach(b=>b.onclick=()=>{addStop();draft.restrictions.custom.splice(+b.dataset.removeStop,1);renderWizard();$('#customRestriction').focus({preventScroll:true});});
    $('#wizardNext').onclick=()=>{
      if (!final) { wizardStep++; renderWizard(); window.scrollTo({top:0,behavior:'instant'}); $('#wizardHeading').focus({preventScroll:true}); return; }
      addStop(); Object.assign(state,draft,{personalized:true}); compatible=compile(state.restrictions);
      makePlan(state.plan);
      if (!restrictionsOnly) { day=0; setFilter('all'); }
      save(); go(restrictionsOnly?wizardReturn:'plan'); toast(restrictionsOnly?'Ограничения сохранены.':'Меню готово — любое блюдо можно заменить.');
    };
  }
  function setFilter(value) {
    filter=value;
    $$('[data-plan-filter]').forEach(b=>{
      const active=b.dataset.planFilter===value;
      b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active));
    });
  }

  $('#startWizard').onclick=()=>startWizard(); $('#editPlan').onclick=()=>startWizard();
  $('#editPlanRestrictions').onclick=()=>startWizard(true); $('#editCatalogRestrictions').onclick=()=>startWizard(true);
  $('#closeWizard').onclick=()=>go(wizardReturn);
  $('#wizardBack').onclick=()=>{
    if (wizardStep && !restrictionsOnly) {wizardStep--;renderWizard();window.scrollTo({top:0,behavior:'instant'});$('#wizardHeading').focus({preventScroll:true});}
    else go(wizardReturn);
  };
  $('.brand').onclick=e=>{e.preventDefault();go('overview');};
  $$('[data-view-target]').forEach(b=>b.onclick=()=>go(b.dataset.viewTarget)); $$('.nav-link').forEach(b=>b.onclick=()=>go(b.dataset.view));
  $('#printPlan').onclick=()=>{renderPrintWeek();window.print();};
  window.addEventListener('beforeprint',()=>{if(view==='plan')renderPrintWeek();});
  $('#modalClose').onclick=()=>closeModal(); $('#recipeModal').onclick=e=>{if(e.target.id==='recipeModal') closeModal();};
  document.addEventListener('keydown',e=>{
    if (!$('#recipeModal').classList.contains('open')) return;
    if (e.key==='Escape') closeModal();
    if (e.key==='Tab') {
      const focusable=$$('button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href], textarea', $('.recipe-modal'));
      if (e.shiftKey && document.activeElement===focusable[0]) {e.preventDefault();focusable.at(-1)?.focus();}
      if (!e.shiftKey && document.activeElement===focusable.at(-1)) {e.preventDefault();focusable[0]?.focus();}
    }
  });
  $('#themeBtn').onclick=()=>{document.body.classList.toggle('dark');persist('plate-theme-v2',document.body.classList.contains('dark'));};
  document.body.classList.toggle('dark',load('plate-theme-v2',false));
  $$('[data-plan-filter]').forEach(b=>b.onclick=()=>{setFilter(b.dataset.planFilter);renderPlan();});
  ['recipeSearch','mealFilter','equipmentFilter','catalogSort','catalogSource'].forEach(id=>$('#'+id).addEventListener(id==='recipeSearch'?'input':'change',renderCatalog));
  makePlan(state.plan);
  $('#heroRecipeCount').textContent=recipes.length;
  renderHero();
})();
