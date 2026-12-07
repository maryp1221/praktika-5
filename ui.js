const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const productWord = {
  one: 'товар',
  few: 'товара',
  many: 'товаров',
  other: 'товара',
};
const pluralRules = new Intl.PluralRules('ru-RU');

export function renderCategories(container, categories) {
  const buttons = categories.map(({ label, value }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-button';
    button.dataset.category = value;
    button.textContent = label;
    return button;
  });

  container.replaceChildren(...buttons);
}

export function updateActiveCategory(container, category) {
  for (const button of container.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
}

function createProductCard(product, index) {
  const card = document.createElement('li');
  card.className = 'product-card';
  card.dataset.productId = product.id;

  const image = document.createElement('img');
  image.className = 'product-image';
  image.src = './images/' + product.image;
  image.alt = '';
  image.width = 414;
  image.height = 414;
  image.loading = index < 3 ? 'eager' : 'lazy';

  const details = document.createElement('div');
  details.className = 'product-details';

  const category = document.createElement('p');
  category.className = 'product-category';
  category.textContent = product.category;

  const name = document.createElement('h3');
  name.className = 'product-name';
  name.textContent = product.name;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = priceFormatter.format(product.price);

  details.append(category, name, price);
  card.append(image, details);
  return card;
}

export function renderProducts(container, products, emptyState, resultCount) {
  const count = products.length;
  container.replaceChildren(...products.map(createProductCard));
  container.hidden = count === 0;
  emptyState.hidden = count > 0;
  resultCount.textContent = count + ' ' + productWord[pluralRules.select(count)];
}
