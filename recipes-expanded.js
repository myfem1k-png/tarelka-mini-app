/*
 * Расширенная подборка рецептов. Все количества рассчитаны на одну взрослую порцию.
 * Рецепты адаптированы и пересказаны по ссылкам source; фотографии сохранены локально.
 * Фотографии из Wikimedia Commons используются с указанной лицензией и атрибуцией.
 */
window.RECIPE_PRODUCTS = Object.assign(window.RECIPE_PRODUCTS || {}, {
  quinoa: ['Киноа', 368], chia: ['Семена чиа', 486], tofu: ['Тофу', 76], coconutmilk: ['Кокосовое молоко', 230, 'мл'],
  oliveoil: ['Оливковое масло', 884, 'мл'], curry: ['Карри-порошок', 325], cumin: ['Молотый кумин', 375], basil: ['Базилик сушёный', 233], ginger: ['Имбирь свежий', 80], eggplant: ['Баклажан', 25],
  balsamic: ['Бальзамический уксус', 88, 'мл'], oatflour: ['Овсяная мука', 404], walnuts: ['Грецкие орехи', 654],
  applevinegar: ['Яблочный уксус', 21, 'мл'], chickpeaflour: ['Нутовая мука', 387]
});

window.RECIPES = window.RECIPES || [];
window.RECIPES.push(
  {
    id: 'expanded-chia-pudding', name: 'Чиа-пудинг с ягодами', meal: ['breakfast', 'snack'], equipment: ['none'], minutes: 130, icon: '🥣',
    ingredients: { chia: 25, milk: 170, yogurt: 70, berries: 80, honey: 8, cinnamon: 0.2 },
    steps: ['Перемешайте чиа с молоком, йогуртом, мёдом и корицей.', 'Оставьте на 10 минут, снова размешайте, накройте и уберите в холодильник минимум на 2 часа.', 'Перед подачей добавьте промытые ягоды.'], source: 'https://www.bbcgoodfood.com/recipes/chia-pudding'
  },
  {
    id: 'expanded-banana-oat-bread', name: 'Банановый овсяный хлеб', meal: 'snack', equipment: ['oven'], minutes: 48, icon: '🍌',
    ingredients: { banana: 140, oatflour: 55, flour: 35, egg: 1, butter: 8, sugar: 10, bakingpowder: 2, cinnamon: 0.5, salt: 0.3, nuts: 12 },
    steps: ['Разомните банан, смешайте с яйцом, растопленным маслом и сахаром.', 'Вмешайте обе муки, разрыхлитель, корицу, соль и рубленые орехи.', 'Переложите в маленькую форму и пеките при 180 °C 28–35 минут до сухой шпажки.'], source: 'https://www.recipetineats.com/banana-bread/'
  },
  {
    id: 'expanded-mushroom-soup', name: 'Суп-пюре из шампиньонов', meal: 'lunch', equipment: ['stove', 'blender'], minutes: 35, icon: '🍄',
    ingredients: { mushrooms: 180, potato: 90, onion: 45, milk: 130, butter: 8, flour: 8, salt: 1, blackpepper: 0.3, bread: 35 },
    steps: ['Обжарьте лук и грибы на половине масла 10 минут. Добавьте картофель и 400 мл воды, варите 18 минут.', 'Растопите оставшееся масло, размешайте с мукой и молоком, прогрейте до лёгкого загустения.', 'Соедините с супом, измельчите блендером, посолите и прогрейте без бурного кипения. Подайте с хлебом.'], source: 'https://www.recipetineats.com/mushroom-soup/'
  },
  {
    id: 'expanded-apple-cabbage-salad', name: 'Салат из капусты с яблоком', meal: ['lunch', 'snack'], equipment: ['none'], minutes: 12, icon: '🥗',
    ingredients: { cabbage: 180, apple: 100, carrot: 55, lemon: 15, oliveoil: 8, applevinegar: 5, mustard: 4, salt: 0.7, blackpepper: 0.2 },
    steps: ['Тонко нашинкуйте капусту, морковь и яблоко.', 'Взбейте масло с лимонным соком, уксусом, горчицей, солью и перцем.', 'Перемешайте салат с заправкой и оставьте на 5 минут, чтобы капуста стала мягче.'], source: 'https://www.loveandlemons.com/cabbage-salad/'
  },
  {
    id: 'expanded-cucumber-yogurt-salad', name: 'Огуречный салат с йогуртом и укропом', meal: ['lunch', 'snack'], equipment: ['none'], minutes: 10, icon: '🥒',
    ingredients: { cucumber: 180, yogurt: 80, garlic: 2, lemon: 8, oliveoil: 5, greens: 8, salt: 0.7, blackpepper: 0.2 },
    steps: ['Нарежьте огурец тонкими полукружьями и слегка посолите.', 'Смешайте йогурт, лимонный сок, масло, чеснок, перец и рубленую зелень.', 'Заправьте огурцы непосредственно перед подачей.'], source: 'https://www.loveandlemons.com/cucumber-salad/'
  },
  {
    id: 'expanded-three-bean-salad', name: 'Салат из фасоли с кукурузой', meal: ['lunch', 'dinner'], equipment: ['none'], minutes: 12, icon: '🫘',
    ingredients: { beans: 150, corn: 70, tomato: 100, onion: 25, oliveoil: 8, lemon: 15, paprika: 0.7, salt: 0.8, greens: 7 },
    steps: ['Промойте фасоль и кукурузу, дайте жидкости стечь. Нарежьте помидор и лук.', 'Смешайте масло, лимонный сок, паприку и соль.', 'Соедините всё с зеленью и охладите 10 минут перед подачей.'], source: 'https://cookieandkate.com/vegan-three-bean-salad/'
  },
  {
    id: 'expanded-quinoa-chickpea-salad', name: 'Салат из киноа и нута', meal: ['lunch', 'dinner'], equipment: ['stove'], minutes: 28, icon: '🥗',
    ingredients: { quinoa: 60, chickpeas: 120, cucumber: 80, tomato: 90, lemon: 15, oliveoil: 8, greens: 8, salt: 0.8, blackpepper: 0.2 },
    steps: ['Промойте киноа, залейте 130 мл воды и варите под крышкой 15 минут. Оставьте на 5 минут.', 'Смешайте нут, огурец, помидор и зелень.', 'Остудите киноа, добавьте к овощам, заправьте маслом, лимоном, солью и перцем.'], source: 'https://www.loveandlemons.com/quinoa-salad-recipe/'
  },
  {
    id: 'expanded-chickpea-coconut-curry', name: 'Нут в кокосовом карри', meal: ['lunch', 'dinner'], equipment: ['stove'], minutes: 32, icon: '🍛',
    ingredients: { chickpeas: 170, coconutmilk: 100, passata: 100, spinach: 65, onion: 50, garlic: 4, oliveoil: 7, curry: 2, cumin: 0.4, salt: 1, rice: 55 },
    steps: ['Сварите рис в 125 мл воды до готовности.', 'Обжарьте лук в масле 6 минут, добавьте чеснок, карри и кумин.', 'Влейте кокосовое молоко и пассату, положите нут, тушите 12 минут. Вмешайте шпинат и подайте с рисом.'], source: 'https://www.loveandlemons.com/chickpea-curry/'
  },
  {
    id: 'expanded-vegetable-curry', name: 'Овощное карри с картофелем', meal: ['lunch', 'dinner'], equipment: ['stove'], minutes: 40, icon: '🥔',
    ingredients: { potato: 170, carrot: 60, pepper: 80, zucchini: 110, coconutmilk: 100, onion: 45, garlic: 4, oliveoil: 8, curry: 2, paprika: 0.5, salt: 1, rice: 45 },
    steps: ['Сварите рис отдельно. Обжарьте лук в масле 5 минут, добавьте чеснок и карри.', 'Положите картофель и морковь, влейте 180 мл воды и тушите 12 минут.', 'Добавьте перец, кабачок и кокосовое молоко. Тушите ещё 12–15 минут до мягкости, подайте с рисом.'], source: 'https://www.bbcgoodfood.com/recipes/vegetable-curry'
  },
  {
    id: 'expanded-tofu-vegetable-rice', name: 'Рис с тофу и овощами', meal: ['lunch', 'dinner'], equipment: ['stove'], minutes: 35, icon: '🍚',
    ingredients: { rice: 70, tofu: 120, carrot: 55, pepper: 70, corn: 60, onion: 40, oliveoil: 8, soy: 12, garlic: 4, blackpepper: 0.2 },
    steps: ['Сварите рис в 160 мл воды и полностью остудите.', 'Обсушите тофу, нарежьте кубиками и обжарьте в половине масла до румяности.', 'Добавьте овощи, чеснок и оставшееся масло, жарьте 7 минут. Вмешайте рис, кукурузу и соевый соус.'], source: 'https://www.loveandlemons.com/vegetable-fried-rice/'
  },
  {
    id: 'expanded-falafel-bowl', name: 'Фалафель с салатом из огурцов и помидоров', meal: ['lunch', 'dinner'], equipment: ['oven', 'blender'], minutes: 45, icon: '🧆',
    ingredients: { chickpeas: 170, chickpeaflour: 18, onion: 35, garlic: 3, cumin: 1, oliveoil: 10, cucumber: 70, tomato: 80, lemon: 15, greens: 8, salt: 1, blackpepper: 0.2 },
    steps: ['Пробейте нут, лук, чеснок, кумин, муку, половину масла, соль и перец до крупной крошки. Охладите 15 минут.', 'Сформируйте 5–6 шариков, смажьте маслом и запекайте при 210 °C 18–22 минуты, перевернув в середине.', 'Нарежьте овощи, заправьте лимоном и подайте с фалафелем и зеленью.'], source: 'https://www.loveandlemons.com/falafel/'
  },
  {
    id: 'expanded-quinoa-stuffed-pepper', name: 'Перец, фаршированный киноа и фасолью', meal: 'dinner', equipment: ['oven'], minutes: 50, icon: '🫑',
    ingredients: { pepper: 180, quinoa: 45, beans: 90, passata: 120, onion: 40, carrot: 40, oliveoil: 6, paprika: 1, cumin: 0.4, salt: 1, cheese: 20 },
    steps: ['Сварите киноа в 100 мл воды 15 минут. Обжарьте лук и морковь в масле 6 минут.', 'Смешайте киноа, фасоль, овощи, паприку, кумин и половину соли. Наполните очищенный перец.', 'Влейте пассату и 100 мл воды в форму, уложите перец, накройте и пеките при 190 °C 30 минут. Посыпьте сыром и запекайте ещё 5 минут.'], source: 'https://www.loveandlemons.com/stuffed-peppers/'
  },
  {
    id: 'expanded-lentil-cabbage-rolls', name: 'Постные голубцы с чечевицей', meal: 'dinner', equipment: ['stove'], minutes: 65, icon: '🥬',
    ingredients: { cabbage: 190, lentils: 60, rice: 25, carrot: 50, onion: 45, passata: 150, oliveoil: 7, garlic: 3, paprika: 1, salt: 1, blackpepper: 0.2 },
    steps: ['Отварите чечевицу 15 минут, рис — 10 минут. Отделите 3–4 капустных листа после 3 минут бланширования.', 'Смешайте крупы с половиной лука и моркови, солью и паприкой. Заверните начинку в листья.', 'Обжарьте остальные овощи, добавьте пассату и 180 мл воды. Уложите голубцы и тушите под крышкой 35 минут.'], source: 'https://www.bbcgoodfood.com/recipes/vegan-cabbage-rolls'
  },
  {
    id: 'expanded-chicken-coconut-curry', name: 'Курица в кокосовом соусе', meal: 'dinner', equipment: ['stove'], minutes: 38, icon: '🍛',
    ingredients: { chicken: 160, coconutmilk: 100, rice: 55, pepper: 70, onion: 45, garlic: 4, oliveoil: 7, curry: 2, paprika: 0.5, salt: 1, lemon: 10 },
    steps: ['Сварите рис. Нарежьте курицу и обжарьте в масле 7 минут.', 'Добавьте лук, перец и чеснок, готовьте 6 минут. Посыпьте карри и паприкой.', 'Влейте кокосовое молоко и 70 мл воды, тушите 15 минут. Посолите, добавьте лимон и проверьте температуру курицы — не ниже 74 °C.'], source: 'https://www.bbcgoodfood.com/recipes/coconut-chicken-curry'
  },
  {
    id: 'expanded-chicken-vegetable-stir-fry', name: 'Курица с овощами на сковороде', meal: 'dinner', equipment: ['stove'], minutes: 30, icon: '🥦',
    ingredients: { chicken: 155, broccoli: 120, carrot: 55, pepper: 70, soy: 12, oliveoil: 8, garlic: 4, ginger: 3, rice: 55, blackpepper: 0.2 },
    steps: ['Сварите рис. Нарежьте курицу тонкими полосками и быстро обжарьте в масле 7–8 минут.', 'Добавьте морковь, перец и брокколи, готовьте 8 минут.', 'Вмешайте чеснок, имбирь и соевый соус, прогрейте 2 минуты. Убедитесь, что курица достигла 74 °C, и подайте с рисом.'], source: 'https://www.bbcgoodfood.com/recipes/chicken-stir-fry'
  },
  {
    id: 'expanded-turkey-meatballs', name: 'Фрикадельки из индейки в томате', meal: 'dinner', equipment: ['stove'], minutes: 40, icon: '🍅',
    ingredients: { turkey: 170, egg: 0.5, bread: 20, milk: 25, onion: 35, passata: 190, oliveoil: 7, paprika: 0.5, salt: 1, blackpepper: 0.3, greens: 7 },
    steps: ['Размочите хлеб в молоке. Смешайте с индейкой, яйцом, половиной лука, солью и перцем, скатайте фрикадельки.', 'Обжарьте их в масле со всех сторон 7 минут.', 'Добавьте оставшийся лук, пассату и 100 мл воды. Тушите под крышкой 20 минут до 74 °C в центре, посыпьте зеленью.'], source: 'https://www.bbcgoodfood.com/recipes/turkey-meatballs'
  },
  {
    id: 'expanded-vegetable-frittata', name: 'Фриттата с кабачком и сыром', meal: ['breakfast', 'dinner'], equipment: ['stove', 'oven'], minutes: 28, icon: '🍳',
    ingredients: { egg: 2, zucchini: 120, tomato: 70, cheese: 30, onion: 35, oliveoil: 7, greens: 7, salt: 0.8, blackpepper: 0.2 },
    steps: ['Обжарьте лук и кабачок в масле 7 минут, добавьте помидор.', 'Взбейте яйца с солью, перцем и половиной зелени, залейте овощи и посыпьте сыром.', 'Готовьте на слабом огне 4 минуты, затем поставьте под гриль или в духовку при 200 °C на 6–8 минут до схватывания.'], source: 'https://www.bbcgoodfood.com/recipes/vegetable-frittata'
  },
  {
    id: 'expanded-baked-potato-beans', name: 'Запечённый картофель с фасолью', meal: ['lunch', 'dinner'], equipment: ['oven'], minutes: 55, icon: '🥔',
    ingredients: { potato: 240, beans: 120, passata: 100, cheese: 25, onion: 35, oliveoil: 7, paprika: 0.8, salt: 1, blackpepper: 0.2, greens: 6 },
    steps: ['Наколите картофель, смажьте половиной масла и пеките при 200 °C 40–45 минут до мягкости.', 'Потушите лук в оставшемся масле, добавьте пассату, фасоль, паприку и 50 мл воды; прогрейте 8 минут.', 'Разрежьте картофель, разомните мякоть вилкой, наполните фасолью и посыпьте сыром и зеленью.'], source: 'https://www.bbcgoodfood.com/recipes/baked-potatoes-beans'
  },
);


