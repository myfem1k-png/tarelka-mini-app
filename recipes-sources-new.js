// Адаптации рецептов трёх сайтов. Количества на одну взрослую порцию:
// твёрдые продукты — г, масло, молоко и кефир — мл, яйца — шт. Консервы взвешены без жидкости.
window.RECIPES.push(
  {
    id: 'editorial-gastronom-manna-pie', name: 'Манник на кефире', meal: ['breakfast', 'snack'], equipment: ['oven'], minutes: 65, icon: '🥧',
    ingredients: { semolina: 30, kefir: 60, flour: 30, egg: 0.5, sugar: 22, butter: 12, bakingpowder: 2, salt: 0.3 },
    steps: [
      'Залейте манку кефиром на 20 минут. Разболтайте яйцо, отмерьте половину и взбейте с сахаром и солью.',
      'Соедините яичную смесь с манкой и 10 г растопленного масла. Вмешайте муку с разрыхлителем.',
      'Смажьте оставшимся маслом небольшую жаропрочную форму. Пеките при 180 °C 25–30 минут до сухой деревянной шпажки и оставьте в форме на 10 минут.'
    ],
    source: 'https://www.gastronom.ru/recipe/68252/pirog-4-stakana-s-mankoj',
    photo: { src: 'assets/dishes/editorial-gastronom-manna-pie.webp', source: 'https://www.gastronom.ru/recipe/68252/pirog-4-stakana-s-mankoj' }
  },
  {
    id: 'editorial-gastronom-turkey-rolls', name: 'Рулетики из индейки с клюквой и орехами', meal: 'dinner', equipment: ['oven'], minutes: 45, icon: '🍗',
    ingredients: { turkey: 180, berries: 35, nuts: 15, onion: 25, cheese: 15, bread: 15, oil: 7, salt: 1, blackpepper: 0.3 },
    steps: [
      'Мелко порубите клюкву, лук и грецкие орехи. Смешайте с тёртым твёрдым сыром и крошками подсушенного хлеба.',
      'Разрежьте филе на два тонких пласта, отбейте, приправьте солью и перцем. Разложите начинку, сверните рулетики и закрепите зубочистками.',
      'Смажьте маслом и запекайте при 190 °C 25–30 минут, пока центр рулетиков не достигнет 74 °C. Выньте зубочистки перед подачей.'
    ],
    source: 'https://www.gastronom.ru/recipe/67518/rulety-iz-indejki-s-klyukvoj-i-orehami',
    photo: { src: 'assets/dishes/editorial-gastronom-turkey-rolls.webp', source: 'https://www.gastronom.ru/recipe/67518/rulety-iz-indejki-s-klyukvoj-i-orehami' }
  },
  {
    id: 'editorial-gastronom-cinnamon-toast', name: 'Запечённые тосты с корицей и орехами', meal: 'breakfast', equipment: ['oven'], minutes: 520, icon: '🍞',
    ingredients: { bread: 70, milk: 110, egg: 1, butter: 10, flour: 12, sugar: 12, cinnamon: 0.8, nuts: 15, salt: 0.3 },
    steps: [
      'Нарежьте хлеб кубиками и положите в небольшую форму. Взбейте яйцо с молоком, половиной сахара и корицы, добавьте соль и залейте хлеб. Накройте и поставьте в холодильник на 8 часов.',
      'Разотрите холодное масло с мукой, остатком сахара и корицы. Вмешайте рубленые орехи и распределите крошку поверх хлеба.',
      'Выпекайте при 175 °C 25–30 минут, пока заливка полностью не схватится, а крошка не подрумянится.'
    ],
    source: 'https://www.gastronom.ru/recipe/67370/zapechennye-tosty-s-koricej-i-orehami',
    photo: { src: 'assets/dishes/editorial-gastronom-cinnamon-toast.webp', source: 'https://www.gastronom.ru/recipe/67370/zapechennye-tosty-s-koricej-i-orehami' }
  },
  {
    id: 'editorial-gastronom-mushroom-caviar', name: 'Икра из шампиньонов с морковью', meal: 'snack', equipment: ['stove', 'blender'], minutes: 90, icon: '🍄',
    ingredients: { mushrooms: 150, carrot: 45, onion: 40, garlic: 3, oil: 8, lemon: 12, bread: 45, salt: 0.8, blackpepper: 0.3 },
    steps: [
      'На масле обжарьте мелко нарезанный лук и тёртую морковь за 6–7 минут. Добавьте нарезанные шампиньоны и жарьте, пока жидкость не испарится и грибы не начнут румяниться, около 12 минут.',
      'Дайте смеси немного остыть. Добавьте чеснок, сок лимона, соль и перец; пробейте блендером короткими импульсами, оставляя мелкие кусочки.',
      'Переложите в закрытую ёмкость, охладите около часа в холодильнике и выложите на ржаной хлеб.'
    ],
    source: 'https://www.gastronom.ru/recipe/65878/ikra-iz-zamorozhennyh-gribov',
    photo: { src: 'assets/dishes/editorial-gastronom-mushroom-caviar.webp', source: 'https://www.gastronom.ru/recipe/65878/ikra-iz-zamorozhennyh-gribov' }
  },
  {
    id: 'editorial-gastronom-bean-soup', name: 'Фасолевый суп с фрикадельками из индейки', meal: 'lunch', equipment: ['stove', 'oven'], minutes: 40, icon: '🍲',
    ingredients: { turkey: 125, bread: 15, milk: 25, beans: 100, carrot: 50, onion: 40, spinach: 35, cheese: 12, oil: 6, salt: 1.2, blackpepper: 0.3 },
    steps: [
      'Размочите хлеб в молоке и отожмите. Смешайте с фаршем из индейки, щепоткой соли и перцем. Скатайте маленькие фрикадельки и запеките на пергаменте при 190 °C за 10–12 минут.',
      'Пока фрикадельки в духовке, обжарьте в кастрюле кубики лука и моркови в масле 5 минут. Влейте 350 мл воды, добавьте фасоль и фрикадельки, варите 7–8 минут до 74 °C в центре фрикаделек.',
      'За 2 минуты до конца варки добавьте шпинат и оставшуюся соль. При подаче посыпьте суп тёртым сыром.'
    ],
    source: 'https://www.gastronom.ru/recipe/67474/fasolevyj-sup-s-frikadelkami-iz-indejki',
    photo: { src: 'assets/dishes/editorial-gastronom-bean-soup.webp', source: 'https://www.gastronom.ru/recipe/67474/fasolevyj-sup-s-frikadelkami-iz-indejki' }
  },
  {
    id: 'editorial-gastronom-tuna-pasta', name: 'Салат из тунца с пастой и помидорами', meal: ['lunch', 'dinner'], equipment: ['stove'], minutes: 25, icon: '🥗',
    ingredients: { pasta: 65, tuna: 95, beans: 65, tomato: 115, garlic: 2, oil: 8, lemon: 15, greens: 7, salt: 0.8, blackpepper: 0.3 },
    steps: [
      'Отварите пасту по инструкции. Слейте воду и перемешайте макароны с половиной масла, чтобы не слиплись.',
      'Когда паста немного остынет, добавьте промытую фасоль, ломтики помидора и крупные кусочки тунца.',
      'Взбейте вилкой оставшееся масло с соком и тёртой цедрой лимона, измельчённым чесноком, солью и перцем. Заправьте салат и посыпьте рубленой зеленью.'
    ],
    source: 'https://www.gastronom.ru/recipe/7890/salat-s-tunca-s-makaronami',
    photo: { src: 'assets/dishes/editorial-gastronom-tuna-pasta.webp', source: 'https://www.gastronom.ru/recipe/7890/salat-s-tunca-s-makaronami' }
  },
  {
    id: 'editorial-iamcook-french-meat', name: 'Говядина по-французски с картофелем', meal: 'dinner', equipment: ['oven'], minutes: 65, icon: '🥩',
    ingredients: { beef: 150, potato: 170, onion: 65, cheese: 35, sourcream: 40, lemon: 10, oil: 5, salt: 1.2, blackpepper: 0.3 },
    steps: [
      'Нарежьте картофель кружками толщиной 3–4 мм, лук — тонкими полукольцами. Говядину нарежьте поперёк волокон и слегка отбейте. Перемешайте лук с лимонным соком.',
      'В смазанную форму выложите картофель, говядину и лук, посолите и поперчите. Смажьте сметаной, накройте фольгой и пеките 35–40 минут при 190 °C.',
      'Уберите фольгу, посыпьте тёртым сыром и запекайте ещё около 10 минут, пока картофель не станет мягким, а мясо не достигнет 63 °C в центре. Дайте отдохнуть не менее 3 минут.'
    ],
    source: 'https://www.iamcook.ru/showrecipe/7487',
    photo: { src: 'assets/dishes/editorial-iamcook-french-meat.jpg', source: 'https://www.iamcook.ru/showrecipe/7487' }
  },
  {
    id: 'editorial-iamcook-meatballs', name: 'Фрикадельки с фетой в томатном соусе', meal: 'dinner', equipment: ['oven'], minutes: 40, icon: '🍅',
    ingredients: { beef: 160, cheese: 35, passata: 160, greens: 6, salt: 0.4, blackpepper: 0.3 },
    steps: [
      'Покрошите фету в говяжий фарш, добавьте половину зелени и перец. Вымесите и скатайте 5–6 фрикаделек.',
      'Разбавьте пассату 50 мл воды, слегка посолите и влейте в небольшую форму. Разложите фрикадельки так, чтобы соус доходил примерно до их середины.',
      'Запекайте при 200 °C 22–26 минут. Доведите фарш до 71 °C в центре самой крупной фрикадельки и посыпьте оставшейся зеленью.'
    ],
    source: 'https://www.iamcook.ru/showrecipe/16032',
    photo: { src: 'assets/dishes/editorial-iamcook-meatballs.jpg', source: 'https://www.iamcook.ru/showrecipe/16032' }
  },
  {
    id: 'editorial-iamcook-duchess-potatoes', name: 'Картофель по-герцогски', meal: 'dinner', equipment: ['stove', 'oven'], minutes: 55, icon: '🥔',
    ingredients: { potato: 200, egg: 0.5, butter: 18, salt: 1 },
    steps: [
      'Отварите очищенный картофель в подсоленной воде за 18–22 минуты до мягкости. Слейте воду и подсушите картофель в горячей кастрюле без крышки около минуты.',
      'Разомните с маслом в гладкое пюре. Дайте немного остыть, перемешайте с половиной взбитого яйца и отсадите на пергамент розочки высотой 3–4 см.',
      'Пеките при 200 °C 15–20 минут до золотистых краёв и плотной середины.'
    ],
    source: 'https://www.iamcook.ru/showrecipe/10377',
    photo: { src: 'assets/dishes/editorial-iamcook-duchess-potatoes.jpg', source: 'https://www.iamcook.ru/showrecipe/10377' }
  },
  {
    id: 'editorial-iamcook-potato-accordion', name: 'Картошка-гармошка с сыром и сметанным соусом', meal: 'dinner', equipment: ['oven'], minutes: 65, icon: '🥔',
    ingredients: { potato: 240, cheese: 45, butter: 8, oil: 7, garlic: 4, sourcream: 40, greens: 6, salt: 1, blackpepper: 0.3 },
    steps: [
      'Хорошо вымойте две небольшие картофелины. Сделайте поперечные надрезы через 3–4 мм, оставляя несколько миллиметров до дна каждого клубня.',
      'Смажьте картофель растительным и растопленным сливочным маслом, посолите, поперчите. Пеките при 200 °C примерно 40–45 минут до мягкости.',
      'Вставьте тонкие ломтики сыра в несколько надрезов и верните в духовку на 5 минут. Смешайте сметану с чесноком и зеленью и подайте к картофелю.'
    ],
    source: 'https://www.iamcook.ru/showrecipe/12135',
    photo: { src: 'assets/dishes/editorial-iamcook-potato-accordion.jpg', source: 'https://www.iamcook.ru/showrecipe/12135' }
  },
  {
    id: 'editorial-iamcook-chicken-julienne', name: 'Жюльен с курицей и шампиньонами', meal: ['lunch', 'dinner'], equipment: ['stove', 'oven'], minutes: 40, icon: '🍄',
    ingredients: { chicken: 135, mushrooms: 125, onion: 40, cheese: 35, sourcream: 65, flour: 7, butter: 8, oil: 6, salt: 1, blackpepper: 0.3 },
    steps: [
      'Обжарьте лук и мелко нарезанные шампиньоны в растительном масле до испарения влаги. Добавьте тонкие полоски курицы и жарьте ещё 5–6 минут.',
      'Разотрите муку с растопленным сливочным маслом на слабом огне. Вмешайте сметану и 30 мл воды, прогрейте до лёгкой густоты и приправьте солью и перцем.',
      'Соедините соус с курицей и грибами в горшочке, посыпьте сыром. Запекайте при 190 °C 10–12 минут до румяной корочки и 74 °C в самых толстых кусочках курицы.'
    ],
    source: 'https://www.iamcook.ru/showrecipe/10269',
    photo: { src: 'assets/dishes/editorial-iamcook-chicken-julienne.jpg', source: 'https://www.iamcook.ru/showrecipe/10269' }
  },
  {
    id: 'editorial-iamcook-salmon-skewers', name: 'Шашлычки из сёмги и цукини', meal: 'dinner', equipment: ['oven'], minutes: 35, icon: '🍢',
    ingredients: { salmon: 165, zucchini: 145, lemon: 20, soy: 8, oil: 6, greens: 6, blackpepper: 0.3 },
    steps: [
      'Снимите кожу с филе, нарежьте рыбу кубиками по 3 см. Смешайте лимонный сок и немного цедры, соевый соус, масло, укроп и перец. Оставьте рыбу в этой смеси в холодильнике на 10 минут.',
      'Нарежьте цукини широкими лентами. Нанижите кусочки рыбы на металлические шпажки, чередуя их со сложенными лентами цукини. Оставшийся маринад выбросьте.',
      'Выложите шпажки на противень и пеките при 210 °C около 10–14 минут. Температура самого толстого куска сёмги должна достичь 63 °C.'
    ],
    source: 'https://www.iamcook.ru/showrecipe/27493',
    photo: { src: 'assets/dishes/editorial-iamcook-salmon-skewers.jpg', source: 'https://www.iamcook.ru/showrecipe/27493' }
  },
  {
    id: 'editorial-say7-tuna-bruschetta', name: 'Брускетта с тунцом и помидорами', meal: ['breakfast', 'snack'], equipment: ['oven'], minutes: 20, icon: '🥖',
    ingredients: { bread: 70, tuna: 80, tomato: 85, greens: 7, oil: 6, salt: 0.4 },
    steps: [
      'Нарежьте багет толстыми ломтиками, сбрызните маслом и подсушите при 180 °C 8–10 минут, до хруста по краям.',
      'Нарежьте помидор мелкими кубиками, слейте лишний сок. Разберите тунца вилкой, смешайте с помидором, рубленой зеленью и солью.',
      'Разложите начинку на слегка остывшем багете непосредственно перед подачей.'
    ],
    source: 'https://www.say7.info/cook/recipe/1521-Brusketta-tuncom.html',
    photo: { src: 'assets/dishes/editorial-say7-tuna-bruschetta.jpg', source: 'https://www.say7.info/cook/recipe/1521-Brusketta-tuncom.html' }
  },
  {
    id: 'editorial-say7-charlotte', name: 'Яблочная шарлотка', meal: 'snack', equipment: ['oven'], minutes: 50, icon: '🍏',
    ingredients: { apple: 125, egg: 1, flour: 40, sugar: 30, butter: 4 },
    steps: [
      'Взбивайте яйцо с сахаром 5–7 минут, пока масса не посветлеет и не увеличится в объёме. Просейте сверху муку и аккуратно вмешайте её лопаткой.',
      'Удалите сердцевину яблока и нарежьте его тонкими дольками. В смазанной небольшой форме чередуйте слои теста и яблок, закончив тестом.',
      'Запекайте при 180 °C 25–30 минут, пока шпажка, воткнутая в тесто, не будет выходить сухой. Дайте остыть 10 минут.'
    ],
    source: 'https://www.say7.info/cook/recipe/401-SHarlotka.html',
    photo: { src: 'assets/dishes/editorial-say7-charlotte.jpg', source: 'https://www.say7.info/cook/recipe/401-SHarlotka.html' }
  },
  {
    id: 'editorial-say7-sochni', name: 'Сочни с творогом', meal: 'snack', equipment: ['oven'], minutes: 55, icon: '🥐',
    ingredients: { cottage: 65, flour: 75, butter: 23, sugar: 26, sourcream: 25, egg: 1, bakingpowder: 1.5 },
    steps: [
      'Взбейте яйцо вилкой и разделите на три равные части. Разотрите мягкое масло с 16 г сахара, добавьте треть яйца и 18 г сметаны. Вмешайте 65 г муки и разрыхлитель.',
      'Соедините творог с оставшимися сахаром, сметаной и мукой и второй третью яйца. Разделите тесто на три части, раскатайте в кружки. На половину каждого положите начинку и прикройте свободным краем.',
      'Положите сочни на пергамент, смажьте оставшимся яйцом и выпекайте при 180 °C 22–26 минут, пока тесто не подрумянится, а начинка не схватится.'
    ],
    source: 'https://www.say7.info/cook/recipe/1121-Sochni.html',
    photo: { src: 'assets/dishes/editorial-say7-sochni.jpg', source: 'https://www.say7.info/cook/recipe/1121-Sochni.html' }
  },
  {
    id: 'editorial-say7-stuffed-fish', name: 'Белая рыба с гремолатой и картофелем', meal: 'dinner', equipment: ['oven'], minutes: 50, icon: '🐟',
    ingredients: { fish: 175, potato: 200, garlic: 4, lemon: 20, greens: 9, oil: 9, salt: 1, blackpepper: 0.3 },
    steps: [
      'Картофель нарежьте тонкими дольками, перемешайте с половиной масла, солью и перцем. Выложите в форму и поставьте в духовку на 20 минут при 200 °C.',
      'Мелко нарежьте петрушку и чеснок, смешайте с тёртой лимонной цедрой. Распределите гремолату между двумя тонкими кусками филе, смажьте рыбу остальным маслом и положите к картофелю.',
      'Пеките ещё 12–16 минут, пока картофель не станет мягким, а рыба не достигнет 63 °C в центре. Подайте с оставшимся лимоном.'
    ],
    source: 'https://www.say7.info/cook/recipe/1223-Ryiba.html',
    photo: { src: 'assets/dishes/editorial-say7-stuffed-fish.jpg', source: 'https://www.say7.info/cook/recipe/1223-Ryiba.html' }
  },
  {
    id: 'editorial-say7-pike-perch', name: 'Судак с шампиньонами, луком и морковью', meal: 'dinner', equipment: ['oven', 'stove'], minutes: 40, icon: '🐟',
    ingredients: { fish: 175, mushrooms: 90, onion: 55, carrot: 65, tomato: 100, lemon: 20, oil: 8, salt: 1, blackpepper: 0.3 },
    steps: [
      'Подрумяньте полукольца лука и пластинки шампиньонов в масле. Добавьте морковь соломкой и жарьте ещё 4–5 минут, приправьте солью и перцем.',
      'Выложите овощи с грибами в форму. Сверху положите филе судака и разложите ломтики лимона, по краям — дольки помидора.',
      'Запекайте при 190 °C 15–20 минут, пока температура в центре филе не достигнет 63 °C.'
    ],
    source: 'https://www.say7.info/cook/recipe/1373-Sudak-zapechennyiy.html',
    photo: { src: 'assets/dishes/editorial-say7-pike-perch.jpg', source: 'https://www.say7.info/cook/recipe/1373-Sudak-zapechennyiy.html' }
  },
  {
    id: 'editorial-say7-cabbage-rolls', name: 'Голубцы с рисом в томатно-сметанном соусе', meal: 'dinner', equipment: ['stove'], minutes: 65, icon: '🥬',
    ingredients: { cabbage: 190, beef: 145, rice: 30, onion: 45, carrot: 50, sourcream: 65, passata: 120, garlic: 3, oil: 7, salt: 1.1, blackpepper: 0.3 },
    steps: [
      'Отварите рис 8–10 минут и слейте воду. Три капустных листа бланшируйте 2–3 минуты, выньте и срежьте толстые прожилки.',
      'Соедините говяжий фарш с рисом, рубленым луком, тёртой морковью, солью и перцем. Разложите по листьям, заверните конвертами и подрумяньте в масле с обеих сторон.',
      'Смешайте сметану, пассату, чеснок и 120 мл воды. Залейте голубцы, накройте и тушите 35–40 минут на слабом огне: капуста должна стать мягкой, а начинка достичь 71 °C.'
    ],
    source: 'https://www.say7.info/cook/recipe/992-Golubcyi.html',
    photo: { src: 'assets/dishes/editorial-say7-cabbage-rolls.jpg', source: 'https://www.say7.info/cook/recipe/992-Golubcyi.html' }
  }
);
