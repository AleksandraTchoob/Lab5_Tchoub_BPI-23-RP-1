// app.js
import { products } from './data.js';
import { renderProducts, clearMessage } from './ui.js';

// Элементы DOM
const messageEl = document.getElementById('message');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortSelect = document.getElementById('sort-select');
const productsList = document.getElementById('products-list');

// Динамическое заполнение выпадающего списка категорий (включая "Все")
const uniqueCategories = ['all', ...new Set(products.map(p => p.category))];
uniqueCategories.forEach(cat => {
  const option = document.createElement('option');
  option.value = cat;
  option.textContent = cat === 'all' ? 'Все категории' : cat;
  categoryFilter.appendChild(option);
});

// Текущее состояние фильтров
let currentSearch = '';
let currentCategory = 'all';
let currentSort = 'default';

// Функция применения всех фильтров и сортировки одновременно
function applyFiltersAndSort() {
  let filtered = products.filter(product => {
    // Поиск по названию без учёта регистра
    const matchesSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase());
    // Фильтр по категории
    const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Сортировка по цене
  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  // Отрисовка результата
  renderProducts(filtered, productsList, messageEl);
}

// Обработчик поиска (обновляется после ввода текста)
searchInput.addEventListener('input', (event) => {
  currentSearch = event.target.value.trim();
  applyFiltersAndSort();
});

// Обработчик фильтра по категории
categoryFilter.addEventListener('change', (event) => {
  currentCategory = event.target.value;
  applyFiltersAndSort();
});

// Обработчик сортировки
sortSelect.addEventListener('change', (event) => {
  currentSort = event.target.value;
  applyFiltersAndSort();
});

// Инициализация при загрузке страницы (отображает весь каталог)
applyFiltersAndSort();
