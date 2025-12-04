/**
 * ============================================
 * JAVASCRIPT ДЛЯ СТРАНИЦЫ РЕЦЕПТОВ
 * Динамическая загрузка и фильтрация рецептов
 * ============================================
 */

// База данных рецептов
const recipes = [
    {
        id: 1,
        title: 'Итальянская паста карбонара',
        description: 'Классический рецепт с беконом, яйцами и пармезаном. Простое и изысканное блюдо.',
        category: 'dinner',
        time: '30 мин',
        servings: '4 порции',
        image: 'https://yandex-images.clstorage.net/X48nrz218/157bd3vZf/2CLx3dvgiHgwr5pD84ggwwo36_S-vISqh9SfjLcmcGzPDP_p3RtOGIkF2U1myfsCSquiJI7D7U8JyfHvgjaePrku7NTq9ZAdRd6KIqOoLNcCQp74-s3su_O9lv3CNwUc3kG7ESjLw9xg8EH4szgLakfe03GP86ED8H21ijsz84doqn3pYwhx6CTbE6NTwHibyurnRM5R3IP_IK5hQiqxrf_YQymQly-QCNS52MvM85rrxlOFwuvFa7gc9S7Ta0NnBCZdSZscieQIkz8nW0iQs66aFyhuoegzLxRSoWqSPUUHmFv9CPvvFFBcTcw7dKPCf0oT1XpfPQPYsHkKn0cXP7Smya3_sP1kvP-fpz-gqPNemsck5jX8b9t4Vp2eUqW99zgzPYxLJwCQ-FU0C_QjSo9uF9FaaymTHNCZrgMvg390RjXZD7hBpFD7SyczEMQLXvJr8GJ9IK9fLEpdSqaltcNYu3kA_-uwPNBdnDsUV9Kn-kvpOvfR76woMW4zx1t_POploRtwGdjkq8drr5BYb5KSV9iiWXjH_xhmqXKWcW0HtO-9DBsDgBRYbVCLEIMyf_rnwcIHDXNU2A3eR9P_Q9QuJTXXQPkAgF9naydEEHsKmlfsAoWwE5s4xtnCEskNtxgvfUQLS3y4EOmAA9iTCpvGm93io1HvhKilKvN_H4to9jU9d4AFiLCPv-ubUIhbllJzgErhGFcr5MLJwmLJPSesz2lc5xPc-MRhlP-IG-bX_o_V0g-9N7yU5e7Tn2fP0O6V6QeAQUwUm8cnJxjQY5puT_B-WXCTz5CaZfqWZTW3sCu5xEt_mLSABbiDNFO-owJzpTZXwYtoROFC81N_i0hioYGbMO0AjOs_u6-IVN_S8rMktr0A5xt8wnHi5llhS8i7VUQXA3CMjG0Y7zzzvt9qd-kmL-VPyCT1evMj-_8Y0kXZS_h1WNir_7vzVMj3NuJ7hAZpZN-fkCIxeuIw',
        difficulty: 'Средняя',
        ingredients: [
            '400 г спагетти',
            '200 г бекона или панчетты',
            '4 яичных желтка',
            '100 г пармезана',
            '2 зубчика чеснока',
            'Соль и черный перец по вкусу',
            'Свежая петрушка для подачи'
        ],
        instructions: [
            'Поставьте большую кастрюлю с подсоленной водой на огонь. Когда вода закипит, добавьте спагетти и варите согласно инструкции на упаковке.',
            'Пока паста варится, нарежьте бекон небольшими кусочками и обжарьте на сковороде до хрустящей корочки.',
            'В миске смешайте яичные желтки, тертый пармезан, соль и перец.',
            'Откиньте пасту на дуршлаг, сохранив немного воды для соуса.',
            'Быстро смешайте горячую пасту с беконом, затем добавьте яичную смесь, постоянно помешивая.',
            'Подавайте сразу, посыпав свежей петрушкой и дополнительным пармезаном.'
        ]
    },
    {
        id: 2,
        title: 'Домашняя пицца Маргарита',
        description: 'Тонкое тесто, свежие томаты и моцарелла. Идеальная пицца для домашнего ужина.',
        category: 'dinner',
        time: '45 мин',
        servings: '2-3 порции',
        image: 'https://avatars.mds.yandex.net/i?id=a4fb96e5e2306a28883a1c6e4fe1bd51d854dae6-6968696-images-thumbs&n=13',
        difficulty: 'Средняя',
        ingredients: [
            '300 г муки',
            '200 мл теплой воды',
            '7 г сухих дрожжей',
            '1 ч.л. соли',
            '1 ст.л. оливкового масла',
            '200 г томатного соуса',
            '250 г моцареллы',
            'Свежий базилик',
            'Оливковое масло для смазывания'
        ],
        instructions: [
            'Смешайте дрожжи с теплой водой и дайте постоять 5 минут.',
            'В большой миске смешайте муку и соль, добавьте дрожжевую смесь и оливковое масло.',
            'Замесите тесто в течение 10 минут, затем накройте и оставьте подниматься на 1 час.',
            'Разогрейте духовку до 250°C. Раскатайте тесто в круг диаметром 30 см.',
            'Выложите тесто на противень, смажьте томатным соусом.',
            'Добавьте нарезанную моцареллу и запекайте 10-12 минут до золотистой корочки.',
            'Перед подачей украсьте свежим базиликом и сбрызните оливковым маслом.'
        ]
    },
    {
        id: 3,
        title: 'Салат Цезарь',
        description: 'С хрустящими гренками и домашним соусом. Классический рецепт салата.',
        category: 'lunch',
        time: '20 мин',
        servings: '4 порции',
        image: 'https://avatars.mds.yandex.net/i?id=2c31c82e9e1c4e308dc11b9e3f28d7ed5f899c59-6257657-images-thumbs&n=13',
        difficulty: 'Легкая',
        ingredients: [
            '1 кочан салата романо',
            '2 куриные грудки',
            '100 г пармезана',
            '4 ломтика белого хлеба',
            '2 зубчика чеснока',
            '3 ст.л. оливкового масла',
            '2 яйца',
            '2 ст.л. лимонного сока',
            '1 ч.л. дижонской горчицы',
            'Анчоусы (по желанию)',
            'Соль и перец'
        ],
        instructions: [
            'Нарежьте хлеб кубиками, смешайте с измельченным чесноком и оливковым маслом, запеките в духовке до хрустящей корочки.',
            'Обжарьте куриные грудки на сковороде до готовности, нарежьте полосками.',
            'Вареные яйца нарежьте пополам.',
            'Для соуса смешайте лимонный сок, горчицу, оливковое масло, соль и перец.',
            'Порвите салат руками, выложите в большую миску.',
            'Добавьте курицу, гренки, яйца и тертый пармезан.',
            'Полейте соусом и аккуратно перемешайте перед подачей.'
        ]
    },
    {
        id: 4,
        title: 'Омлет с овощами',
        description: 'Сытный и полезный завтрак с болгарским перцем, помидорами и зеленью.',
        category: 'breakfast',
        time: '15 мин',
        servings: '2 порции',
        image: 'https://avatars.mds.yandex.net/i?id=6a924c91d9f762b476f839a0361b03c1ab258b51-11843777-images-thumbs&n=13',
        difficulty: 'Легкая',
        ingredients: [
            '4 яйца',
            '1 болгарский перец',
            '1 помидор',
            '50 г сыра',
            '2 ст.л. молока',
            'Зелень (петрушка, укроп)',
            'Соль и перец',
            '1 ст.л. растительного масла'
        ],
        instructions: [
            'Нарежьте перец и помидор небольшими кубиками.',
            'Взбейте яйца с молоком, солью и перцем.',
            'Разогрейте сковороду с маслом, обжарьте овощи 2-3 минуты.',
            'Влейте яичную смесь, готовьте на среднем огне.',
            'Когда низ подрумянится, переверните омлет или сложите пополам.',
            'Добавьте тертый сыр и зелень перед подачей.'
        ]
    },
    {
        id: 5,
        title: 'Тирамису',
        description: 'Итальянский десерт с кофе, маскарпоне и какао. Нежное и воздушное лакомство.',
        category: 'dessert',
        time: '60 мин',
        servings: '6-8 порций',
        image: 'https://avatars.mds.yandex.net/i?id=cad8f45cf3ea6aa19e9fefa9e0d67832a5f60720-5494799-images-thumbs&n=13',
        difficulty: 'Сложная',
        ingredients: [
            '500 г маскарпоне',
            '6 яичных желтков',
            '100 г сахара',
            '300 мл крепкого кофе',
            '200 г савоярди (печенье)',
            'Какао-порошок',
            '2 ст.л. рома или коньяка (по желанию)'
        ],
        instructions: [
            'Приготовьте крепкий кофе, остудите и добавьте алкоголь (если используете).',
            'Взбейте желтки с сахаром на водяной бане до пышности.',
            'Добавьте маскарпоне к желткам, аккуратно перемешайте.',
            'Быстро обмакните печенье в кофе (не давайте размокнуть).',
            'Выложите слой печенья в форму, затем слой крема.',
            'Повторите слои, последний слой - крем.',
            'Посыпьте какао и уберите в холодильник на 4-6 часов.'
        ]
    },
    {
        id: 6,
        title: 'Куриный суп с лапшой',
        description: 'Ароматный и согревающий суп с курицей, овощами и домашней лапшой.',
        category: 'lunch',
        time: '40 мин',
        servings: '4 порции',
        image: 'https://avatars.mds.yandex.net/i?id=436641dc69ba1d1c0b4d2b3880e037c7ce2b8202-5875527-images-thumbs&n=13',
        difficulty: 'Легкая',
        ingredients: [
            '400 г куриного филе',
            '200 г лапши',
            '1 луковица',
            '2 моркови',
            '2 стебля сельдерея',
            '1.5 л куриного бульона',
            'Зелень (петрушка, укроп)',
            'Соль и перец',
            '2 ст.л. растительного масла'
        ],
        instructions: [
            'Нарежьте курицу кубиками, обжарьте на сковороде до золотистого цвета.',
            'Нарежьте овощи: лук кубиками, морковь и сельдерей соломкой.',
            'В кастрюле обжарьте лук до прозрачности, добавьте морковь и сельдерей.',
            'Добавьте курицу и бульон, доведите до кипения.',
            'Варите 15 минут, затем добавьте лапшу и готовьте еще 8-10 минут.',
            'Перед подачей добавьте зелень, соль и перец по вкусу.'
        ]
    },
    {
        id: 7,
        title: 'Блины с ягодами',
        description: 'Нежные блины с клубникой и черникой. Идеальный завтрак для выходного дня.',
        category: 'breakfast',
        time: '25 мин',
        servings: '4 порции',
        image: 'https://avatars.mds.yandex.net/i?id=d671a5481e7fd162a5b0d58e92156d5c28d993d2-7854793-images-thumbs&n=13',
        difficulty: 'Легкая',
        ingredients: [
            '200 г муки',
            '2 яйца',
            '300 мл молока',
            '2 ст.л. сахара',
            '1 ч.л. разрыхлителя',
            'Щепотка соли',
            '2 ст.л. растительного масла',
            '200 г свежих ягод',
            'Мед или кленовый сироп'
        ],
        instructions: [
            'Смешайте муку, сахар, разрыхлитель и соль в миске.',
            'В другой миске взбейте яйца с молоком и маслом.',
            'Соедините сухие и жидкие ингредиенты, перемешайте до однородности.',
            'Разогрейте сковороду, смажьте маслом.',
            'Выливайте тесто порциями, жарьте по 2-3 минуты с каждой стороны.',
            'Подавайте с ягодами и медом или сиропом.'
        ]
    },
    {
        id: 8,
        title: 'Лосось на гриле',
        description: 'Нежный лосось с лимоном и травами. Полезное и вкусное блюдо.',
        category: 'dinner',
        time: '25 мин',
        servings: '4 порции',
        image: 'https://yandex-images.clstorage.net/X48nrz218/157bd3vZf/2CLx3dvgiHgwr5pD84ggwwo36_S-vISqh9SfjKs2bS2yQP6siR9CNIRd7Ag--fpTDobGNKuStA5p2dHvkiauA8U-7MTq_YQlZeq2IqOoLNcCQp74-s3su_O9lv3CNwUc3kG7ESjLw9xg8EH4szgLakfe03GP86ED8H21ijsz84doqn3pYwhx6CTbE6NTwHibyurnRM5R3IP_IK5hQiqxrf_YQymQly-QCNS52MvM85rrxlOFwuvFa7gc9S7Ta0NnBCZdSZscieQIkz8nW0iQs66aFyhuoegzLxRSoWqSPUUHmFv9CPvvFFBcTcw7dKPCf0oT1XpfPQPYsHkKn0cXP7Smya3_sP1kvP-fpz-gqPNemsck5jX8b9t4Vp2eUqW99zgzPYxLJwCQ-FU0C_QjSo9uF9FaaymTHNCZrgMvg390RjXZD7hBpFD7SyczEMQLXvJr8GJ9IK9fLEpdSqaltcNYu3kA_-uwPNBdnDsUV9Kn-kvpOvfR76woMW4zx1t_POploRtwGdjkq8drr5BYb5KSV9iiWXjH_xhmqXKWcW0HtO-9DBsDgBRYbVCLEIMyf_rnwcIHDXNU2A3eR9P_Q9QuJTXXQPkAgF9naydEEHsKmlfsAoWwE5s4xtnCEskNtxgvfUQLS3y4EOmAA9iTCpvGm93io1HvhKilKvN_H4to9jU9d4AFiLCPv-ubUIhbllJzgErhGFcr5MLJwmLJPSesz2lc5xPc-MRhlP-IG-bX_o_V0g-9N7yU5e7Tn2fP0O6V6QeAQUwUm8cnJxjQY5puT_B-WXCTz5CaZfqWZTW3sCu5xEt_mLSABbiDNFO-owJzpTZXwYtoROFC81N_i0hioYGbMO0AjOs_u6-IVN_S8rMktr0A5xt8wnHi5llhS8i7VUQXA3CMjG0Y7zzzvt9qd-kmL-VPyCT1evMj-_8Y0kXZS_h1WNir_7vzVMj3NuJ7hAZpZN-fkCIxeuIw',
        difficulty: 'Средняя',
        ingredients: [
            '4 стейка лосося',
            '2 лимона',
            '3 ст.л. оливкового масла',
            'Свежий укроп',
            'Соль и перец',
            'Овощи для гарнира'
        ],
        instructions: [
            'Замаринуйте лосось в смеси оливкового масла, сока лимона, соли и перца на 15 минут.',
            'Разогрейте гриль или сковороду-гриль.',
            'Обжарьте лосось по 4-5 минут с каждой стороны до золотистой корочки.',
            'Подавайте с дольками лимона и свежим укропом.',
            'В качестве гарнира подойдут овощи на пару или салат.'
        ]
    },
    {
        id: 9,
        title: 'Шоколадный торт',
        description: 'Нежный шоколадный торт с кремом. Десерт для особых случаев.',
        category: 'dessert',
        time: '90 мин',
        servings: '8-10 порций',
        image: 'https://avatars.mds.yandex.net/i?id=44d1a463635bb443268138f651253ea82106e3ba-5336145-images-thumbs&n=13',
        difficulty: 'Сложная',
        ingredients: [
            '200 г темного шоколада',
            '200 г сливочного масла',
            '4 яйца',
            '150 г сахара',
            '100 г муки',
            '50 г какао-порошка',
            '300 мл сливок для крема',
            '50 г сахарной пудры'
        ],
        instructions: [
            'Растопите шоколад с маслом на водяной бане.',
            'Взбейте яйца с сахаром до пышной пены.',
            'Аккуратно смешайте шоколадную смесь с яйцами.',
            'Просейте муку и какао, добавьте в тесто.',
            'Вылейте в форму и запекайте при 180°C 25-30 минут.',
            'Взбейте сливки с сахарной пудрой для крема.',
            'Остудите торт, разрежьте пополам, промажьте кремом.'
        ]
    },
    {
        id: 10,
        title: 'Сэндвич с авокадо',
        description: 'Свежий сэндвич с авокадо, яйцом и зеленью. Здоровый и сытный завтрак.',
        category: 'breakfast',
        time: '10 мин',
        servings: '2 порции',
        image: 'https://avatars.mds.yandex.net/i?id=e67fbd6379cd6c8b3f3b09918495b5ef20aa87d9-5965946-images-thumbs&n=13',
        difficulty: 'Легкая',
        ingredients: [
            '4 ломтика хлеба',
            '1 спелый авокадо',
            '2 яйца',
            'Листья салата',
            'Соль и перец',
            'Лимонный сок',
            'Оливковое масло'
        ],
        instructions: [
            'Разомните авокадо вилкой, добавьте лимонный сок, соль и перец.',
            'Сварите яйца вкрутую или всмятку (по желанию).',
            'Обжарьте хлеб до золотистой корочки.',
            'Намажьте авокадо на хлеб, добавьте листья салата.',
            'Сверху положите яйцо, нарезанное ломтиками.',
            'Накройте вторым ломтиком хлеба и подавайте.'
        ]
    },
    {
        id: 11,
        title: 'Рататуй',
        description: 'Французское овощное рагу с баклажанами, кабачками и помидорами.',
        category: 'lunch',
        time: '50 мин',
        servings: '4 порции',
        image: 'https://avatars.mds.yandex.net/i?id=6f1d523ce31eedfb892660c589cfb4684634048b-5673334-images-thumbs&n=13',
        difficulty: 'Средняя',
        ingredients: [
            '2 баклажана',
            '2 кабачка',
            '3 помидора',
            '1 болгарский перец',
            '1 луковица',
            '3 зубчика чеснока',
            'Оливковое масло',
            'Свежий базилик',
            'Соль и перец'
        ],
        instructions: [
            'Нарежьте все овощи кружочками одинаковой толщины.',
            'Обжарьте лук и чеснок в оливковом масле до мягкости.',
            'Выложите овощи в форму для запекания слоями или по кругу.',
            'Полейте оливковым маслом, посолите и поперчите.',
            'Запекайте при 180°C 40-45 минут до мягкости овощей.',
            'Перед подачей украсьте свежим базиликом.'
        ]
    },
    {
        id: 12,
        title: 'Чизкейк',
        description: 'Классический нью-йоркский чизкейк с нежным кремом и хрустящей основой.',
        category: 'dessert',
        time: '120 мин',
        servings: '10-12 порций',
        image: 'https://avatars.mds.yandex.net/i?id=ce138655b60cd4fff6a989f66c6de1378076da93-5655541-images-thumbs&n=13',
        difficulty: 'Сложная',
        ingredients: [
            '200 г печенья',
            '100 г сливочного масла',
            '600 г сливочного сыра',
            '200 г сахара',
            '3 яйца',
            '200 мл сметаны',
            '1 ч.л. ванильного экстракта',
            'Цедра лимона'
        ],
        instructions: [
            'Измельчите печенье в крошку, смешайте с растопленным маслом.',
            'Выложите в форму, утрамбуйте и уберите в холодильник.',
            'Взбейте сливочный сыр с сахаром до гладкости.',
            'Добавьте яйца по одному, затем сметану, ваниль и цедру.',
            'Вылейте на основу, запекайте при 160°C 1 час.',
            'Остудите в выключенной духовке, затем уберите в холодильник на ночь.'
        ]
    }
];

// Текущий фильтр категории
let currentCategory = 'all';
// Текущий поисковый запрос
let currentSearch = '';

/**
 * Инициализация страницы рецептов
 */
document.addEventListener('DOMContentLoaded', function() {
    initFilters();
    initSearch();
    loadRecipes();
});

/**
 * Инициализация фильтров по категориям
 */
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем активный класс со всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Добавляем активный класс к нажатой кнопке
            this.classList.add('active');
            
            // Обновляем текущую категорию
            currentCategory = this.getAttribute('data-category');
            
            // Перезагружаем рецепты с новым фильтром
            loadRecipes();
        });
    });
}

/**
 * Инициализация поиска
 */
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput) {
        // Поиск при вводе текста (с задержкой)
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentSearch = this.value.toLowerCase().trim();
                loadRecipes();
            }, 300); // Задержка 300мс для оптимизации
        });
        
        // Поиск при нажатии кнопки
        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                currentSearch = searchInput.value.toLowerCase().trim();
                loadRecipes();
            });
        }
        
        // Поиск при нажатии Enter
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                currentSearch = this.value.toLowerCase().trim();
                loadRecipes();
            }
        });
    }
}

/**
 * Загрузка и отображение рецептов
 */
function loadRecipes() {
    const container = document.getElementById('recipesContainer');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const noResults = document.getElementById('noResults');
    
    if (!container) return;
    
    // Показываем индикатор загрузки
    if (loadingIndicator) {
        loadingIndicator.style.display = 'block';
    }
    container.innerHTML = '';
    
    // Имитация загрузки (для демонстрации)
    setTimeout(() => {
        // Фильтруем рецепты
        const filteredRecipes = filterRecipes();
        
        // Скрываем индикатор загрузки
        if (loadingIndicator) {
            loadingIndicator.style.display = 'none';
        }
        
        // Если рецепты не найдены
        if (filteredRecipes.length === 0) {
            if (noResults) {
                noResults.style.display = 'block';
            }
            return;
        }
        
        // Скрываем сообщение "не найдено"
        if (noResults) {
            noResults.style.display = 'none';
        }
        
        // Отображаем рецепты
        filteredRecipes.forEach((recipe, index) => {
            const recipeCard = createRecipeCard(recipe, index);
            container.appendChild(recipeCard);
        });
        
        // Инициализируем анимации для новых элементов
        initRecipeAnimations();
    }, 500);
}

/**
 * Фильтрация рецептов по категории и поисковому запросу
 */
function filterRecipes() {
    return recipes.filter(recipe => {
        // Фильтр по категории
        const categoryMatch = currentCategory === 'all' || recipe.category === currentCategory;
        
        // Фильтр по поисковому запросу
        const searchMatch = currentSearch === '' || 
            recipe.title.toLowerCase().includes(currentSearch) ||
            recipe.description.toLowerCase().includes(currentSearch);
        
        return categoryMatch && searchMatch;
    });
}

/**
 * Создание карточки рецепта
 */
function createRecipeCard(recipe, index) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    
    // Определяем цвет сложности
    let difficultyColor = '#4ecdc4'; // Легкая
    if (recipe.difficulty === 'Средняя') {
        difficultyColor = '#ffe66d';
    } else if (recipe.difficulty === 'Сложная') {
        difficultyColor = '#ff6b6b';
    }
    
    card.innerHTML = `
        <div class="recipe-image" style="background-image: url('${recipe.image}')"></div>
        <div class="recipe-content">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                <h3>${recipe.title}</h3>
                <span style="background-color: ${difficultyColor}; color: white; padding: 4px 10px; border-radius: 15px; font-size: 0.75rem; font-weight: 600;">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
                <span class="recipe-time">⏱ ${recipe.time}</span>
                <a href="recipe-detail.html?id=${recipe.id}" class="btn btn-secondary" style="padding: 6px 15px; font-size: 0.9rem; text-decoration: none; display: inline-block;">Рецепт</a>
            </div>
        </div>
    `;
    
    // Анимация появления
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
    
    return card;
}

/**
 * Инициализация анимаций для рецептов
 */
function initRecipeAnimations() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    recipeCards.forEach(card => {
        // Эффект при наведении
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        });
    });
}

