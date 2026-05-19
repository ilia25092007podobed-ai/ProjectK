// БАЗА ДАННЫХ ТОВАРОВ
const products = [
    { id: 1, name: "Sony WH-1000XM5", category: "Наушники", brand: "Sony", price: 32990, oldPrice: 39990, badge: "Акция", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=300&fit=crop", desc: "Беспроводные наушники с активным шумоподавлением", specs: "30 ч работы, Bluetooth 5.2" },
    { id: 2, name: "JBL Charge 5", category: "Колонки", brand: "JBL", price: 14990, oldPrice: null, badge: null, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop", desc: "Портативная колонка, защита от воды", specs: "20 Вт, Powerbank" },
    { id: 3, name: "Yamaha RX-V6A", category: "Усилители", brand: "Yamaha", price: 68990, oldPrice: 79990, badge: "Хит", img: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&h=300&fit=crop", desc: "7.2-канальный AV-ресивер", specs: "8K HDMI, Dolby Atmos" },
    { id: 4, name: "Sennheiser HD 660S2", category: "Наушники", brand: "Sennheiser", price: 45990, oldPrice: null, badge: "Новинка", img: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&h=300&fit=crop", desc: "Открытые студийные наушники", specs: "300 Ом, высокое разрешение" },
    { id: 5, name: "Bose SoundLink Flex", category: "Колонки", brand: "Bose", price: 12990, oldPrice: 15990, badge: "Акция", img: "https://avatars.mds.yandex.net/i?id=ed2f3889d7ca4e02aecaef6af94af0d3d7650dea-13020977-images-thumbs&n=13", desc: "Компактная Bluetooth-колонка", specs: "12 ч автономии" },
    { id: 6, name: "Denon AVR-X2800H", category: "Усилители", brand: "Denon", price: 89990, oldPrice: null, badge: null, img: "https://avatars.mds.yandex.net/i?id=e405aaa2886e70f7626c59b98b95c7e03dca4480-3756503-images-thumbs&n=13", desc: "7.2-канальный 8K-усилитель", specs: "HEOS, Voice Control" }
];

// Состояние текущих фильтров
let currentFilterState = { cats: [], brands: [], maxPrice: 100000 };
let currentPage = 'home';

// Функция для показа детальной страницы товара
function showProductDetail(id) {
    const content = renderProductDetail(id);
    document.getElementById('app-root').innerHTML = content;
    window.scrollTo(0, 0);
}

// Рендер детальной страницы товара
function renderProductDetail(productId) {
    const prod = products.find(p => p.id == productId);
    if (!prod) return `<div class="container section"><p>Товар не найден</p></div>`;
    return `
        <div class="container section">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                <div><img src="${prod.img}" style="width:100%; border-radius:24px;" alt="${prod.name}"></div>
                <div>
                    <h1>${prod.name}</h1>
                    <p class="product-desc" style="margin: 1rem 0;">${prod.desc}</p>
                    <table style="width:100%; border-collapse: collapse; margin: 1rem 0;">
                        <tr><td style="padding:8px 0;"><strong>Категория</strong></td><td>${prod.category}</td></tr>
                        <tr><td style="padding:8px 0;"><strong>Бренд</strong></td><td>${prod.brand}</td></tr>
                        <tr><td style="padding:8px 0;"><strong>Характеристики</strong></td><td>${prod.specs}</td></tr>
                    </table>
                    <div class="product-price" style="font-size:2rem;">${prod.price.toLocaleString()} ₽ ${prod.oldPrice ? `<span class="old-price">${prod.oldPrice.toLocaleString()} ₽</span>` : ''}</div>
                    <button class="btn btn-primary" style="margin-top:1.5rem;" onclick="alert('Товар добавлен в корзину (демо)')">Добавить в корзину</button>
                </div>
            </div>
        </div>
    `;
}

// Рендер главной страницы
function renderHome() {
    const saleProducts = products.slice(0, 3);
    const heroSvg = `
        <svg class="hero-svg" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 64L60 58.7C120 53.3 240 42.7 360 42.7C480 42.7 600 53.3 720 64C840 74.7 960 85.3 1080 85.3C1200 85.3 1320 74.7 1380 69.3L1440 64V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V64Z" fill="url(#waveGradient)" fill-opacity="0.3"/>
            <path d="M0 80L60 74.7C120 69.3 240 58.7 360 58.7C480 58.7 600 69.3 720 80C840 90.7 960 101.3 1080 101.3C1200 101.3 1320 90.7 1380 85.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V80Z" fill="url(#waveGradient2)" fill-opacity="0.2"/>
            <defs>
                <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.6"/>
                    <stop offset="100%" stop-color="#0a58ca" stop-opacity="0.1"/>
                </linearGradient>
                <linearGradient id="waveGradient2" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#6366f1" stop-opacity="0.5"/>
                    <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.05"/>
                </linearGradient>
            </defs>
        </svg>
    `;
    return `
        <div class="hero">
            ${heroSvg}
            <div class="container">
                <h1>Аудио- и видеотехника премиум-класса</h1>
                <p>Наушники, колонки, усилители — истинное звучание. Доставка по всей Беларуси</p>
                <div class="btn-group">
                    <button class="btn btn-primary" id="gotoCatalogBtn">Перейти в каталог</button>
                    <button class="btn btn-outline-light" id="gotoOrderBtn">Оставить заявку</button>
                </div>
            </div>
        </div>
        <div class="container section">
            <h2 class="section-title">Акции и новинки</h2>
            <div class="products-grid">
                ${saleProducts.map(p => `
                    <div class="product-card" data-id="${p.id}">
                        <img class="product-img" src="${p.img}" alt="${p.name}">
                        <div class="product-info">
                            ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
                            <div class="product-title">${p.name}</div>
                            <div class="product-desc">${p.desc}</div>
                            <div class="product-price">${p.price.toLocaleString()} ₽ ${p.oldPrice ? `<span class="old-price">${p.oldPrice.toLocaleString()} ₽</span>` : ''}</div>
                            <button class="btn btn-primary" style="margin-top:12px; width:100%;" data-id="${p.id}" data-detail="true">Подробнее</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div style="text-align:center; margin-top:2rem;"><button class="btn btn-primary" id="catalogFromHome">Весь каталог →</button></div>
        </div>
    `;
}

// Рендер страницы каталога
function renderCatalog() {
    const categories = [...new Set(products.map(p => p.category))];
    const brands = [...new Set(products.map(p => p.brand))];
    return `
        <div class="container section">
            <h2 class="section-title">Каталог техники</h2>
            <div class="catalog-layout">
                <div class="filter-sidebar">
                    <h3>Фильтры</h3>
                    <div class="filter-group"><h4>Категория</h4>${categories.map(cat => `<label class="filter-option"><input type="checkbox" value="${cat}" class="filter-cat"> ${cat}</label>`).join('')}</div>
                    <div class="filter-group"><h4>Бренд</h4>${brands.map(br => `<label class="filter-option"><input type="checkbox" value="${br}" class="filter-brand"> ${br}</label>`).join('')}</div>
                    <div class="filter-group"><h4>Цена до (₽)</h4><input type="range" id="priceFilter" min="0" max="100000" step="1000" value="100000"><span id="priceValue">100 000</span></div>
                    <button class="filter-reset" id="resetFilters">Сбросить фильтры</button>
                </div>
                <div class="products-area">
                    <div id="catalogGrid" class="products-grid"></div>
                </div>
            </div>
        </div>
    `;
}

// Обновление сетки товаров в каталоге
function updateCatalogGrid() {
    const container = document.getElementById('catalogGrid');
    if (!container) return;
    const filtered = products.filter(p => {
        if (currentFilterState.cats.length && !currentFilterState.cats.includes(p.category)) return false;
        if (currentFilterState.brands.length && !currentFilterState.brands.includes(p.brand)) return false;
        if (p.price > currentFilterState.maxPrice) return false;
        return true;
    });
    if (filtered.length === 0) { container.innerHTML = '<p>Товаров не найдено</p>'; return; }
    container.innerHTML = filtered.map(p => `
        <div class="product-card" data-id="${p.id}">
            <img class="product-img" src="${p.img}" alt="${p.name}">
            <div class="product-info">
                ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
                <div class="product-title">${p.name}</div>
                <div class="product-desc">${p.desc}</div>
                <div class="product-price">${p.price.toLocaleString()} ₽</div>
                <button class="btn btn-primary" style="margin-top:12px;" data-id="${p.id}" data-detail="true">Подробнее</button>
            </div>
        </div>
    `).join('');
    attachProductCardEvents();
}

// Привязка событий для карточек товаров
function attachProductCardEvents() {
    document.querySelectorAll('.product-card').forEach(card => {
        const btn = card.querySelector('[data-detail="true"]');
        const cardId = card.getAttribute('data-id');
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (cardId) showProductDetail(cardId);
            });
        }
        if (cardId) {
            card.addEventListener('click', (e) => {
                if (e.target.tagName !== 'BUTTON') showProductDetail(cardId);
            });
        }
    });
}

// Инициализация фильтров
function initFiltersAndGrid() {
    updateCatalogGrid();
    const catCheckboxes = document.querySelectorAll('.filter-cat');
    const brandCheckboxes = document.querySelectorAll('.filter-brand');
    const priceSlider = document.getElementById('priceFilter');
    const priceSpan = document.getElementById('priceValue');
    const resetBtn = document.getElementById('resetFilters');

    function refreshFilters() {
        currentFilterState.cats = Array.from(catCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        currentFilterState.brands = Array.from(brandCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        updateCatalogGrid();
    }

    catCheckboxes.forEach(cb => cb.addEventListener('change', refreshFilters));
    brandCheckboxes.forEach(cb => cb.addEventListener('change', refreshFilters));
    if (priceSlider) {
        priceSlider.addEventListener('input', (e) => {
            currentFilterState.maxPrice = parseInt(e.target.value);
            priceSpan.innerText = currentFilterState.maxPrice.toLocaleString();
            updateCatalogGrid();
        });
    }
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            catCheckboxes.forEach(cb => cb.checked = false);
            brandCheckboxes.forEach(cb => cb.checked = false);
            if (priceSlider) { priceSlider.value = '100000'; currentFilterState.maxPrice = 100000; priceSpan.innerText = '100 000'; }
            currentFilterState.cats = [];
            currentFilterState.brands = [];
            updateCatalogGrid();
        });
    }
    attachProductCardEvents();
}

// Экранирование для XML
function escapeXml(unsafe) {
    if (!unsafe) return '';
    return unsafe.replace(/[<>&'"]/g, function (c) {
        if (c === '<') return '&lt;';
        if (c === '>') return '&gt;';
        if (c === '&') return '&amp;';
        if (c === '\'') return '&apos;';
        if (c === '"') return '&quot;';
        return c;
    });
}

// Инициализация формы заказа
function initOrderForm() {
    const form = document.getElementById('orderForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const city = document.getElementById('city').value.trim() || "Не указан";
        const category = document.getElementById('category').value;
        const budget = document.getElementById('budget').value;
        const wishes = document.getElementById('wishes').value;
        const agreement = document.getElementById('agreement').checked;

        let valid = true;
        document.querySelectorAll('.error-input').forEach(el => el.classList.remove('error-input'));
        if (!name) { document.getElementById('name').classList.add('error-input'); valid = false; }
        if (!email || !email.includes('@')) { document.getElementById('email').classList.add('error-input'); valid = false; }
        if (!phone || phone.replace(/\D/g, '').length < 9) { document.getElementById('phone').classList.add('error-input'); valid = false; }
        if (!agreement) { alert('Необходимо согласие на обработку данных'); valid = false; }
        if (!valid) { alert('Заполните обязательные поля корректно'); return; }

        const date = new Date().toISOString();
        const xmlString = `<?xml version="1.0" encoding="UTF-8"?>
<order_request>
    <client>
        <name>${escapeXml(name)}</name>
        <email>${escapeXml(email)}</email>
        <phone>${escapeXml(phone)}</phone>
        <city>${escapeXml(city)}</city>
    </client>
    <product_preferences>
        <category>${escapeXml(category)}</category>
        <budget>${escapeXml(budget)}</budget>
        <additional_wishes>${escapeXml(wishes)}</additional_wishes>
    </product_preferences>
    <agreement>
        <accepted>true</accepted>
        <submission_date>${date}</submission_date>
    </agreement>
</order_request>`;

        const previewDiv = document.getElementById('xmlPreview');
        if (previewDiv) previewDiv.textContent = xmlString;
        const blob = new Blob([xmlString], { type: 'application/xml' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = `order_request_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.xml`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        alert('Заявка сохранена! XML-файл скачан.');
    });
}

// Рендер страницы "О компании"
function renderAbout() {
    return `<div class="container section"><h2 class="section-title">О компании</h2><p>Магазин Audiotech — лидер в продаже профессиональной аудиотехники с 2015 года. Официальная гарантия, помощь в выборе, экспресс-доставка. Наши клиенты получают лучшее качество звука и видео.</p><p>📍 Адрес: Минск, пр-т Независимости 123<br>📞 +375 (17) 388-22-11</p></div>`;
}

// Навигация между страницами
function navigateTo(page) {
    currentPage = page;
    let content = '';
    if (page === 'home') content = renderHome();
    else if (page === 'catalog') content = renderCatalog();
    else if (page === 'order') content = renderOrderPage();
    else if (page === 'about') content = renderAbout();
    document.getElementById('app-root').innerHTML = content;

    if (page === 'home') {
        document.getElementById('gotoCatalogBtn')?.addEventListener('click', () => navigateTo('catalog'));
        document.getElementById('gotoOrderBtn')?.addEventListener('click', () => navigateTo('order'));
        document.getElementById('catalogFromHome')?.addEventListener('click', () => navigateTo('catalog'));
        attachProductCardEvents();
    }
    if (page === 'catalog') {
        initFiltersAndGrid();
    }
    if (page === 'order') {
        initOrderForm();
    }
    window.scrollTo(0, 0);
    highlightActiveNav(page);
}

// Рендер страницы заявки
function renderOrderPage() {
    return `
        <div class="container section">
            <h2 class="section-title">Заявка на подбор техники</h2>
            <div class="order-form-container">
                <form id="orderForm">
                    <div class="form-group"><label>Имя *</label><input type="text" id="name" placeholder="Иван Петров"></div>
                    <div class="form-group"><label>Email *</label><input type="email" id="email" placeholder="ivan@example.com"></div>
                    <div class="form-group"><label>Телефон *</label><input type="tel" id="phone" placeholder="+375291234567"></div>
                    <div class="form-group"><label>Город</label><input type="text" id="city" placeholder="Минск"></div>
                    <div class="form-group"><label>Категория техники</label><select id="category"><option value="Наушники">Наушники</option><option value="Колонки">Колонки</option><option value="Усилители">Усилители</option><option value="Саундбар">Саундбар</option></select></div>
                    <div class="form-group"><label>Бюджет (₽)</label><select id="budget"><option value="до 15000">до 15 000</option><option value="15000-30000">15 000 - 30 000</option><option value="30000-60000">30 000 - 60 000</option><option value="60000+">60 000+</option></select></div>
                    <div class="form-group"><label>Дополнительные пожелания</label><textarea id="wishes" rows="3" placeholder="Нужен усилитель с мощностью >100 Вт, бренды: Yamaha & Denon"></textarea></div>
                    <div class="checkbox-group"><input type="checkbox" id="agreement"> <label style="font-weight:normal;">Согласен на обработку персональных данных *</label></div>
                    <button type="submit" class="btn btn-primary" style="width:100%; margin-top:1rem;">Сформировать XML и скачать</button>
                    <div id="xmlPreview" class="xml-preview">Сгенерированный XML появится здесь...</div>
                </form>
            </div>
        </div>
    `;
}

// Подсветка активного пункта меню
function highlightActiveNav(page) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) link.classList.add('active');
    });
}

// Инициализация навигации
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        navigateTo(page);
    });
});

// Старт приложения
navigateTo('home');