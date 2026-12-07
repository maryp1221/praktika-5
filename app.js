import { products } from './data.js';
import { renderCategories, renderProducts, updateActiveCategory } from './ui.js';

const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const categoryButtons = document.querySelector('#categories');
const productList = document.querySelector('#products');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const resetButton = document.querySelector('#reset');

const categoryNames = [...new Set(products.map(product => product.category))];
const categories = [
  { label: 'Все', value: '' },
  ...categoryNames.map(name => ({ label: name, value: name })),
];

const priceComparators = {
  'price-asc': (first, second) => first.price - second.price,
  'price-desc': (first, second) => second.price - first.price,
};

let selectedCategory = '';

function updateCatalog() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru-RU');

  const visibleProducts = products.filter(product => {
    const matchesName = product.name.toLocaleLowerCase('ru-RU').includes(query);
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  const compareByPrice = priceComparators[sortSelect.value];
  if (compareByPrice) {
    visibleProducts.sort(compareByPrice);
  }

  updateActiveCategory(categoryButtons, selectedCategory);
  renderProducts(productList, visibleProducts, emptyState, resultCount);
}

searchInput.addEventListener('input', updateCatalog);
sortSelect.addEventListener('change', updateCatalog);

categoryButtons.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;

  selectedCategory = button.dataset.category;
  updateCatalog();
});

resetButton.addEventListener('click', () => {
  searchInput.value = '';
  selectedCategory = '';
  sortSelect.value = 'default';
  updateCatalog();
  searchInput.focus();
});

renderCategories(categoryButtons, categories);
updateCatalog();
