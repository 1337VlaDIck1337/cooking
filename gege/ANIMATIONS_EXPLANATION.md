# Анимации для карточек рецептов - Объяснение кода

## 1. Анимация появления карточек (JavaScript)

**Файл:** `recipes.js`, функция `createRecipeCard()`

```javascript
function createRecipeCard(recipe, index) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    // НАЧАЛЬНОЕ СОСТОЯНИЕ - карточка невидима и смещена вниз
    card.style.opacity = '0';                    // Полностью прозрачная
    card.style.transform = 'translateY(30px)';  // Смещена на 30px вниз
    
    // НАСТРОЙКА ПЕРЕХОДА - плавная анимация с задержкой
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    //                                                      ↑
    //                                    Задержка для каждой карточки (0.1s, 0.2s, 0.3s...)
    
    // ... создание содержимого карточки ...
    
    // ФИНАЛЬНОЕ СОСТОЯНИЕ - карточка появляется через 100ms
    setTimeout(() => {
        card.style.opacity = '1';           // Становится видимой
        card.style.transform = 'translateY(0)'; // Возвращается на место
    }, 100);
    
    return card;
}
```

**Что делает:**
- Карточка создается невидимой (`opacity: 0`) и смещенной вниз на 30px
- Через 100ms карточка плавно появляется и поднимается на свое место
- Каждая следующая карточка имеет задержку 0.1s больше предыдущей
- Результат: карточки появляются последовательно снизу вверх

---

## 2. Анимация при наведении на карточку (CSS)

**Файл:** `styles.css`

```css
.recipe-card {
    background: var(--white);
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 5px 20px var(--shadow);
    transition: var(--transition);  /* Плавный переход для всех свойств */
}

.recipe-card:hover {
    transform: translateY(-5px) scale(1.05);  /* Поднимается и увеличивается */
    box-shadow: 0 10px 30px var(--shadow-hover);  /* Тень становится сильнее */
}
```

**Что делает:**
- При наведении курсора карточка:
  - Поднимается на 5px вверх (`translateY(-5px)`)
  - Увеличивается на 5% (`scale(1.05)`)
  - Тень становится более выраженной
- Все изменения происходят плавно благодаря `transition`

---

## 3. Анимация изображения внутри карточки (CSS)

**Файл:** `styles.css`

```css
.recipe-image {
    width: 100%;
    height: 200px;
    background-size: cover;
    background-position: center;
    transition: transform 0.3s ease;  /* Плавное изменение размера */
}

.recipe-card:hover .recipe-image {
    transform: scale(1.05);  /* Изображение увеличивается на 5% */
}
```

**Что делает:**
- При наведении на карточку изображение внутри увеличивается на 5%
- Создает эффект "зума" на фотографии
- Анимация длится 0.3 секунды

---

## 4. Анимация кнопок (JavaScript)

**Файл:** `recipes.js`, функция `initRecipeAnimations()`

```javascript
function initRecipeAnimations() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    recipeCards.forEach(card => {
        // При наведении курсора
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });
        
        // При убирании курсора
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        });
    });
}
```

**Что делает:**
- При наведении: карточка поднимается на 10px и немного увеличивается
- При убирании курсора: карточка возвращается в исходное состояние
- Дополнительно усиливает эффект hover

---

## 5. CSS класс для масштабирования (CSS)

**Файл:** `styles.css`

```css
.scale-on-hover {
    transition: var(--transition);  /* Плавный переход */
}

.scale-on-hover:hover {
    transform: scale(1.05);  /* Увеличение на 5% при наведении */
}
```

**Что делает:**
- Простой класс для элементов, которые нужно увеличивать при наведении
- Используется на главной странице для карточек рецептов

---

## Итоговый эффект:

1. **При загрузке страницы:**
   - Карточки появляются последовательно снизу вверх
   - Каждая следующая карточка с небольшой задержкой
   - Плавное появление с изменением прозрачности

2. **При наведении курсора:**
   - Вся карточка поднимается и увеличивается
   - Изображение внутри также увеличивается
   - Тень становится более выраженной
   - Все изменения плавные благодаря transition

3. **При убирании курсора:**
   - Карточка плавно возвращается в исходное состояние

Все анимации работают вместе, создавая современный и приятный пользовательский опыт!

