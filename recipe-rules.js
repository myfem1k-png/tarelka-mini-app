(() => {
  'use strict';
  const groups = {
    allergy: [
      ['nuts','Орехи','🥜'], ['gluten','Глютен','🌾'], ['lactose','Лактоза','🥛'], ['peanut','Арахис','🥜'],
      ['seafood','Морепродукты','🦐'], ['egg','Яйца','🥚'], ['honey','Мёд','🍯'], ['soy','Соя','🫘'], ['fish','Рыба','🐟'],
      ['citrus','Цитрусы','🍊'], ['sesame','Кунжут','🫓'], ['milk','Молоко и молочные продукты','🥛'],
      ['mustard','Горчица','🌱'], ['celery','Сельдерей','🌿'], ['lupin','Люпин','🫘'], ['sulphites','Сульфиты','🍇']
    ],
    dislike: [
      ['mushrooms','Грибы','🍄'], ['onion','Лук','🧅'], ['garlic','Чеснок','🧄'], ['olives','Оливки','🫒'],
      ['eggplant','Баклажаны','🍆'], ['cilantro','Кинза','🌿'], ['spicy','Острое','🌶️'], ['sugar','Добавленный сахар','🍬'],
      ['redmeat','Красное мясо','🥩'], ['coffee','Кофе','☕'], ['tofu','Тофу','🧊'], ['meat','Любое мясо','🍗'],
      ['fish','Рыба','🐟'], ['lactose','Молочные','🥛'], ['pork','Свинина','🥓']
    ]
  };
  const idsFor = {
    nuts:'nuts', gluten:'flour bread pasta bulgur semolina oats soy', lactose:'milk yogurt cottage sourcream cheese kefir butter',
    egg:'egg', honey:'honey', soy:'soy tofu silkentofu', fish:'fish salmon tuna crabsticks', seafood:'shrimp squid mussels crabsticks', citrus:'orange lemon', mushrooms:'mushrooms', onion:'onion',
    garlic:'garlic', redmeat:'beef pork lamb', spicy:'blackpepper', sugar:'sugar', meat:'chicken turkey beef pork lamb',
    pork:'pork', tofu:'tofu', mustard:'mustard', celery:'celery', sesame:'sesame tahini'
  };
  const prefixes = {
    nuts:'орех миндал фундук кешью фисташ пекан макадам', peanut:'арахис',
    gluten:'пшени пшенич глютен клейков мук паниров хлеб батон сухар булоч лаваш макарон спагет лапш вермишел кускус булгур манка манку манн полб рожь ржан ячмен перлов пиво пива пивом солод сейтан',
    lactose:'лактоз молок молоч сливки сливок сливоч сметан творо йогур кефир ряжен маскарп рикот моцар пармез брынз фета фету сыр сырник сгущ простокваш пахт сыворот казеин гхи',
    egg:'яйц яич яичниц желт майонез меланж овальбум', honey:'мед меда медом медов',
    soy:'соя сои сою соев тофу темпе эдамам мисо',
    fish:'рыб лосос семг тунц тунец форел треск минтай минта хек горбуш скумбр сардин сельд селед анчоус судак палтус камбал тилап зубат карас карп щук кефал мойв сюрим сурим шпрот окун дорад сибас пикш кильк кета кеты угор угря стерляд тресков ворчестер вустершир вустер',
    seafood:'морепродукт кревет кальмар миди краб устриц гребеш омар лобстер лангуст осьминог каракат рак раки раков моллюск сурим',
    citrus:'цитрус апельс лимон лайм мандар грейпфрут помело кумкват бергам', sesame:'кунжут тахин сезам',
    mustard:'горчиц горчич дижон', celery:'сельдер', lupin:'люпин', sulphites:'сульфит диоксидсеры e220 е220 e221 е221 e222 е222 e223 е223 e224 е224 e225 е225 e226 е226 e227 е227 e228 е228 винный винного винным',
    mushrooms:'гриб шампин вешен лисич боров опят опен шиитак портобел трюф', onion:'лук луков шалот порей порея пореем', garlic:'чеснок чесноч чеснока чесноком',
    olives:'оливк оливок оливоч маслин', eggplant:'баклаж', cilantro:'кинз кориандр', spicy:'чили кайен халап васаби табаско аджик харисс пеперон',
    sugar:'сахар сироп декстроз глюкоз меласс паток', redmeat:'говядин говяж телят теляч свинин свин баран ягнен ягня козля олен бекон ветчин колбас сосиск салями прошут панчет карбонад',
    meat:'мяс кури куриц куроч индей индюш утка утку утки утк утиный утиное утиной крол гуся гусь гусин птиц',
    coffee:'кофе эспресс американо', tofu:'тофу', pork:'свинин свин бекон панчет сало салом ветчин прошут карбонад пеперон'
  };
  const exact = new Set('паста пасту пастой сыр мед меда медом кета кеты рак раки раков лук гусь гуся сало салом'.split(' '));
  const norm = s => String(s ?? '').toLowerCase().replaceAll('ё','е').trim();
  const words = s => norm(s).match(/[\p{L}\p{N}]+/gu) || [];
  const matchPrefix = (tokens, prefix) => tokens.some(token => exact.has(prefix) ? token === prefix : token.startsWith(prefix));
  const dairy = ['сыр','сыра','сыру','сыре','сыром','сыры','сыров','сырный','сырная','сырное','сырные','сырного','сырной','сырным','сырную'];
  const dependent = {milk:['lactose'],meat:['redmeat','pork'],redmeat:['pork']};
  function flagsFor(id, text) {
    const normalized = words(text).join(' ').replace(/без (?:яиц|глютена|лактозы)(?= |$)/gu,'');
    const tokens = normalized.split(/\s+/u);
    const dairyTokens = normalized.replace(/(?:кокосов|растительн|овсян|миндальн|соев)\S* молок\S*/gu,'').split(/\s+/u);
    const oliveTokens = normalized.replace(/оливков\S* масл\S*/gu,'').split(/\s+/u);
    const flags = new Set();
    for (const [key, ids] of Object.entries(idsFor)) if (ids.split(' ').includes(id)) flags.add(key);
    for (const [key, values] of Object.entries(prefixes)) {
      const relevantTokens = key==='lactose' ? dairyTokens : key==='olives' ? oliveTokens : tokens;
      if (values.split(' ').some(prefix => matchPrefix(relevantTokens, prefix))) flags.add(key);
    }
    if (dairy.some(w=>tokens.includes(w))) flags.add('lactose');
    if (/(?:остр\S*|жгуч\S*|черн\S*) пер(?:ец|ц\S*)|пер(?:ец|ца) чили/u.test(normalized)) flags.add('spicy');
    if (/(?:соус\S* из устриц|устричн\S* соус)/u.test(normalized)) flags.add('seafood');
    if (/(?:чесно\S*|красн\S*|зелен\S*|репчат\S*|шнитт|порей) лук/u.test(normalized)) flags.add('onion');
    if (/(?:вино|вина|вином|винный уксус|сухофрукт)/u.test(normalized)) flags.add('sulphites');
    if (!/(?:баклажан|кабач|овощн|грибн|шампиньон)\S* икр|икр\S* из (?:кабач|баклаж|гриб|шампиньон)/u.test(normalized) && /(?:^| )икр[аыуеой]{1,2}(?: |$)/u.test(normalized)) flags.add('fish');
    if (/(?:мясн\S*|курин\S*|говяж\S*|куриц\S*) бульон/u.test(normalized)) flags.add('meat');
    if (/(?:^| )(?:изюм\S*|кураг\S*|чернослив\S*|сухофрукт\S*|бальзамическ\S* уксус\S*|виноградн\S* уксус\S*)(?: |$)/u.test(normalized)) flags.add('sulphites');
    if (id==='chickpeaflour' && !tokens.some(t=>t.startsWith('пшен'))) flags.delete('gluten');
    return flags;
  }
  const keysFor = key => [key, ...(dependent[key] || [])];
  const exactTerms = new Set(['рис','сок','мак','чай','вино']);
  const forms = {'рис':['рис','риса','рисе','рису','рисом','рисов'], 'сок':['сок','сока','соке','соку','соком'], 'мак':['мак','мака','маку','маком'], 'чай':['чай','чая','чаем','чаю'], 'вино':['вино','вина','вином','вине']};
  function stem(word) {
    if (word.length <= 3) return word;
    return word.replace(/(?:иями|ами|ями|ыми|ими|ого|его|ому|ему|ую|юю|ая|яя|ое|ее|ые|ие|ой|ей|ом|ем|ов|ев|ам|ям|ах|ях|ою|ею|[аеёиоуыэюяьй])$/u, '');
  }
  function termMatches(text, label) {
    const query = words(label), tokens = words(text);
    if (!query.length || query.length > tokens.length) return false;
    return tokens.some((_, i) => query.every((q,j) => {
      const token = tokens[i+j];
      if (!token) return false;
      if (exactTerms.has(q)) return forms[q].includes(token);
      if (q.length <= 3) return q === token;
      const root = stem(q);
      return q===token || root===stem(token) || (root.length>=5 && token.startsWith(root));
    }));
  }
  const dictionary = new Map(Object.values(groups).flat().map(([id,label])=>[id,label]));
  const categoryAliases = new Map(Object.values(groups).flat().map(([id,label])=>[norm(label),id]));
  const blank = () => ({allergy:[], dislike:[], custom:[]});
  function normalizeRestrictions(value) {
    const valid = blank();
    for (const group of ['allergy','dislike']) {
      if (Array.isArray(value?.[group])) valid[group] = [...new Set(value[group].filter(k=>groups[group].some(([id])=>id===k)))];
    }
    if (Array.isArray(value?.custom)) valid.custom = value.custom.filter(entry=>typeof entry?.label==='string' && words(entry.label).length).map(({id,label})=>({id,label:label.trim()}));
    return valid;
  }
  function createMatcher(products) {
    const cache = new WeakMap();
    function recipeIndex(r) {
      if (!cache.has(r)) {
        const ids = Object.keys(r.ingredients);
        const ingredientNames = ids.map(id=>products[id]?.[0] || id);
        const texts = [r.name, ...ingredientNames, ...r.steps];
        const flags = new Set([...flagsFor('',texts.join(' ')), ...ids.flatMap((id,i)=>[...flagsFor(id,ingredientNames[i])]), ...(r.tags || [])]);
        cache.set(r,{ids,texts,flags});
      }
      return cache.get(r);
    }
    function compile(restrictions) {
      const custom = restrictions.custom.map(({id,label})=>({id,label}));
      const categories = custom.map(({id,label})=>!id && categoryAliases.get(norm(label))).filter(Boolean);
      const keys = new Set([...restrictions.allergy,...restrictions.dislike,...categories].flatMap(keysFor));
      return r => {
        if (!keys.size && !custom.length) return true;
        const {ids,texts,flags} = recipeIndex(r);
        for (const key of keys) if (flags.has(key)) return false;
        return !custom.some(({id,label})=>ids.includes(id) || texts.some(text=>termMatches(text,label)));
      };
    }
    return {compile};
  }
  const labels = r => [...new Set([...r.allergy,...r.dislike].map(id=>dictionary.get(id)).concat(r.custom.map(entry=>entry.label)))];
  window.PLATE_RULES = {groups, norm, termMatches, normalizeRestrictions, labels, createMatcher};
})();
