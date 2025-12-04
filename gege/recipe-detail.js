/**
 * ============================================
 * JAVASCRIPT ДЛЯ СТРАНИЦЫ ДЕТАЛЬНОГО РЕЦЕПТА
 * Отображение полного рецепта с ингредиентами и инструкциями
 * ============================================
 */

document.addEventListener('DOMContentLoaded', function() {
    // Получаем ID рецепта из URL
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = parseInt(urlParams.get('id'));
    
    if (recipeId) {
        loadRecipeDetail(recipeId);
    } else {
        showError('Рецепт не найден');
    }
});

/**
 * Загрузка и отображение детального рецепта
 */
function loadRecipeDetail(recipeId) {
    // Находим рецепт в базе данных
    const recipe = recipes.find(r => r.id === recipeId);
    
    if (!recipe) {
        showError('Рецепт не найден');
        return;
    }
    
    // Отображаем рецепт
    displayRecipe(recipe);
}

/**
 * Отображение рецепта на странице
 */
function displayRecipe(recipe) {
    const container = document.querySelector('.recipe-detail-content');
    if (!container) return;
    
    // Определяем цвет сложности
    let difficultyColor = '#4ecdc4'; // Легкая
    if (recipe.difficulty === 'Средняя') {
        difficultyColor = '#ffe66d';
    } else if (recipe.difficulty === 'Сложная') {
        difficultyColor = '#ff6b6b';
    }
    
    // Создаем HTML для рецепта
    let html = `
        <div class="recipe-detail-header">
            <a href="recipes.html" class="back-link">← Назад к рецептам</a>
            <div class="recipe-detail-image" style="background-image: url('${recipe.image}'); background-color: var(--secondary-color);"></div>
            <div class="recipe-detail-info">
                <h1 class="fade-in">${recipe.title}</h1>
                <p class="recipe-description fade-in-delay">${recipe.description}</p>
                <div class="recipe-meta fade-in-delay-2">
                    <div class="meta-item">
                        <span class="meta-icon">⏱</span>
                        <span class="meta-text">${recipe.time}</span>
                    </div>
                    ${recipe.servings ? `
                    <div class="meta-item">
                        <span class="meta-icon">🍽️</span>
                        <span class="meta-text">${recipe.servings}</span>
                    </div>
                    ` : ''}
                    <div class="meta-item">
                        <span class="meta-icon">📊</span>
                        <span class="meta-text" style="background-color: ${difficultyColor}; color: white; padding: 4px 12px; border-radius: 15px;">
                            ${recipe.difficulty}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Добавляем ингредиенты, если они есть
    if (recipe.ingredients && recipe.ingredients.length > 0) {
        html += `
            <div class="recipe-section slide-up">
                <h2>Ингредиенты</h2>
                <ul class="ingredients-list">
                    ${recipe.ingredients.map(ingredient => `
                        <li>
                            <span class="ingredient-checkbox">☐</span>
                            <span class="ingredient-text">${ingredient}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }
    
    // Добавляем инструкции, если они есть
    if (recipe.instructions && recipe.instructions.length > 0) {
        html += `
            <div class="recipe-section slide-up-delay">
                <h2>Инструкция по приготовлению</h2>
                <ol class="instructions-list">
                    ${recipe.instructions.map((instruction, index) => `
                        <li>
                            <span class="step-number">${index + 1}</span>
                            <span class="step-text">${instruction}</span>
                        </li>
                    `).join('')}
                </ol>
            </div>
        `;
    }
    
    // Если нет детальной информации, показываем только основное
    if (!recipe.ingredients && !recipe.instructions) {
        html += `
            <div class="recipe-section slide-up">
                <div class="no-details">
                    <p>Детальная информация о рецепте скоро будет добавлена.</p>
                    <p>${recipe.description}</p>
                </div>
            </div>
        `;
    }
    
    container.innerHTML = html;
    
    // Добавляем функциональность для чекбоксов ингредиентов
    initIngredientCheckboxes();
}

/**
 * Инициализация интерактивных чекбоксов для ингредиентов
 */
function initIngredientCheckboxes() {
    const checkboxes = document.querySelectorAll('.ingredient-checkbox');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('click', function() {
            if (this.textContent === '☐') {
                this.textContent = '☑';
                this.parentElement.classList.add('checked');
            } else {
                this.textContent = '☐';
                this.parentElement.classList.remove('checked');
            }
        });
    });
}

/**
 * Показ ошибки
 */
function showError(message) {
    const container = document.querySelector('.recipe-detail-content');
    if (container) {
        container.innerHTML = `
            <div class="error-message">
                <h2>${message}</h2>
                <a href="recipes.html" class="btn btn-primary">Вернуться к рецептам</a>
            </div>
        `;
    }
}

