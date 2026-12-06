// ui.js
// Отображает сообщение в заданном элементе
export function showMessage(element, text, type = 'error') {
  element.textContent = text;
  element.className = `message ${type}`;
}

//Очищает сообщение в заданном элементе
export function clearMessage(element) {
  element.textContent = '';
  element.className = 'message';
}

//Отрисовывает список товаров
export function renderProducts(productsToRender, container, messageEl) {
  container.innerHTML = '';

  // Если совпадений нет, показывает «Товары не найдены»
  if (productsToRender.length === 0) {
    showMessage(messageEl, 'Товары не найдены', 'error');
    return;
  }

  clearMessage(messageEl);

  productsToRender.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const info = document.createElement('div');
    info.className = 'product-info';
    
    const name = document.createElement('h3');
    name.textContent = product.name;

    const category = document.createElement('p');
    category.textContent = `Категория: ${product.category}`;

    info.append(name, category);

    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = `${product.price.toLocaleString('ru-RU')} ₽`;

    card.append(info, price);
    container.appendChild(card);
  });
}
