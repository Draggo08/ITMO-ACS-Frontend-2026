const restaurantId = new URLSearchParams(location.search).get('id');
const restaurant = restaurants.find(item => item.id === restaurantId);

if (restaurant) {
  const article = document.querySelector('#restaurant');
  document.title = restaurant.name + ' — Столик';

  article.innerHTML = `
    <div class="row g-4 align-items-center">
      <div class="col-md-6">
        <img class="restaurant-photo rounded-3" src="${restaurant.photo}" alt="${restaurant.alt}">
      </div>
      <div class="col-md-6">
        <h1>${restaurant.name}</h1>
        <p class="text-body-secondary">${restaurant.cuisine} · ${restaurant.district}</p>
        <p>${restaurant.description}</p>
        <p class="mb-2">${restaurant.address}</p>
        <p class="mb-2">Ежедневно с 12:00 до 22:00</p>
        <p class="mb-3">Средний чек ${rubles(restaurant.price)}</p>
      </div>
    </div>
    <div class="row g-4 mt-2">
      <section class="col-md-6">
        <h2 class="h4">Меню</h2>
        <ul class="list-group" id="menu"></ul>
      </section>
      <section class="col-md-6">
        <h2 class="h4">Отзывы</h2>
        <blockquote class="bg-white border rounded-3 p-3 mb-0">«${restaurant.review}»</blockquote>
      </section>
    </div>`;

  const menu = document.querySelector('#menu');
  for (const [dish, price] of restaurant.menu) {
    menu.innerHTML += `
      <li class="list-group-item d-flex justify-content-between gap-3">
        <span>${dish}</span><span class="text-nowrap">${rubles(price)}</span>
      </li>`;
  }
  article.hidden = false;
} else {
  document.querySelector('#missing').hidden = false;
}
