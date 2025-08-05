// Global Variables - точная копия React версии
let currentTripType = 'roundtrip';
let currentAuthMode = 'login';
let isSearching = false;
let isSwapping = false;

// Data - точная копия React версии
const destinations = [
    {
        city: "Москва",
        country: "Россия",
        price: "от 980,000",
        discount: "-15%",
        popular: true,
        description: "Красная площадь и Кремль",
        emoji: "🏛️"
    },
    {
        city: "Стамбул",
        country: "Турция",
        price: "от 750,000",
        discount: "-20%",
        popular: true,
        description: "Босфор и Айя-София",
        emoji: "🕌"
    },
    {
        city: "Дубай",
        country: "ОАЭ",
        price: "от 1,200,000",
        discount: "-10%",
        popular: false,
        description: "Бурдж-Халифа и роскошь",
        emoji: "🏗️"
    },
    {
        city: "Алматы",
        country: "Казахстан",
        price: "от 450,000",
        discount: "-25%",
        popular: true,
        description: "Горы и современность",
        emoji: "🏔️"
    },
    {
        city: "Бишкек",
        country: "Кыргызстан",
        price: "от 380,000",
        discount: "-30%",
        popular: false,
        description: "Тянь-Шань и культура",
        emoji: "⛰️"
    },
    {
        city: "Душанбе",
        country: "Таджикистан",
        price: "от 420,000",
        discount: "-18%",
        popular: false,
        description: "Памир и традиции",
        emoji: "🏞️"
    }
];

const features = [
    {
        title: "Безопасность превыше всего",
        description: "Современный флот и высочайшие стандарты безопасности",
        icon: "fas fa-shield-alt",
        color: "linear-gradient(45deg, #3b82f6, #06b6d4)",
        emoji: "🛡️"
    },
    {
        title: "Пунктуальность",
        description: "98% рейсов выполняются точно по расписанию",
        icon: "fas fa-clock",
        color: "linear-gradient(45deg, #10b981, #059669)",
        emoji: "⏰"
    },
    {
        title: "Премиум сервис",
        description: "Исключительное обслуживание на борту и в аэропорту",
        icon: "fas fa-award",
        color: "linear-gradient(45deg, #8b5cf6, #ec4899)",
        emoji: "🏆"
    }
];

const statistics = [
    { number: "2M+", label: "Довольных пассажиров", icon: "fas fa-users" },
    { number: "50K+", label: "Выполненных рейсов", icon: "fas fa-plane" },
    { number: "98%", label: "Пунктуальность", icon: "fas fa-clock" },
    { number: "4.8", label: "Рейтинг сервиса", icon: "fas fa-heart" }
];

const loyaltyTiers = [
    {
        name: "Bronze",
        icon: "fas fa-star",
        color: "#d97706",
        description: "Базовые привилегии для начинающих путешественников",
        benefits: [
            { label: "Накопление миль", value: "1x" },
            { label: "Приоритетная регистрация", value: "✓" },
            { label: "Скидка на услуги", value: "5%" }
        ],
        range: "0 - 25,000 миль",
        progress: 25
    },
    {
        name: "Silver",
        icon: "fas fa-gift",
        color: "#6b7280",
        description: "Расширенные привилегии для частых пассажиров",
        benefits: [
            { label: "Накопление миль", value: "1.25x" },
            { label: "Приоритетная посадка", value: "✓" },
            { label: "Дополнительный багаж", value: "+10кг" },
            { label: "Доступ в бизнес-зал", value: "2 раза/год" }
        ],
        range: "25,000 - 75,000 миль",
        progress: 60
    },
    {
        name: "Gold",
        icon: "fas fa-trophy",
        color: "#f59e0b",
        description: "Максимальные привилегии для VIP-клиентов",
        benefits: [
            { label: "Накопление миль", value: "1.5x" },
            { label: "Бесплатные апгрейды", value: "✓" },
            { label: "Персональный менеджер", value: "✓" },
            { label: "Трансферы в аэропорт", value: "✓" }
        ],
        range: "75,000+ миль",
        progress: 100
    }
];

// Initialize page - точная копия React версии
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    showAppModal();
});

function initializePage() {
    // Set minimum date for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departureDate').min = today;
    document.getElementById('returnDate').min = today;
    
    // Create floating particles (много звезд)
    createFloatingParticles();
    
    // Populate destinations
    populateDestinations();
    
    // Populate features
    populateFeatures();
    
    // Populate statistics
    populateStatistics();
    
    // Populate loyalty tiers
    populateLoyaltyTiers();
    
    // Setup interactive light
    setupInteractiveLight();
    
    // Animate elements on scroll
    setupScrollAnimations();
}

// Create floating particles - много звезд как в React
function createFloatingParticles() {
    const particlesContainer = document.getElementById('floatingParticles');
    
    // Создаем 50 звезд (много как в React версии)
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (10 + Math.random() * 20) + 's';
        
        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random opacity
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        particlesContainer.appendChild(particle);
    }
}

function setupEventListeners() {
    // Trip type change
    document.addEventListener('change', function(e) {
        if (e.target.name === 'tripType') {
            setTripType(e.target.value);
        }
    });
    
    // Departure date change
    document.getElementById('departureDate').addEventListener('change', function() {
        const returnDateField = document.getElementById('returnDate');
        returnDateField.min = this.value;
        if (returnDateField.value && returnDateField.value < this.value) {
            returnDateField.value = '';
        }
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal.id);
            }
        }
    });
}

function setupInteractiveLight() {
    const interactiveLight = document.getElementById('interactiveLight');
    
    document.addEventListener('mousemove', function(e) {
        const x = e.clientX;
        const y = e.clientY;
        
        interactiveLight.style.left = x + 'px';
        interactiveLight.style.top = y + 'px';
    });
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                
                // Animate counters for statistics
                if (entry.target.classList.contains('stat-number')) {
                    const target = entry.target.textContent.replace(/[^\d]/g, '');
                    if (target) {
                        animateCounter(entry.target, parseInt(target));
                    }
                }
            }
        });
    }, observerOptions);
    
    // Observe animated elements
    document.querySelectorAll('.destination-card, .feature-card, .stat-card, .loyalty-tier').forEach(el => {
        observer.observe(el);
    });
}

// Navigation Functions - точная копия React версии
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    mobileNav.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
}

function closeMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    mobileNav.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
}

function handleLanguageClick() {
    showToast('Смена языка', 'Функция смены языка будет доступна в ближайшее время');
}

function handleSupportClick() {
    showToast('Служба поддержки', 'Мы работаем 24/7 для вашего комфорта. Телефон: +998 71 123 45 67');
}

// Flight Search Functions - точная копия React версии
function setTripType(type) {
    currentTripType = type;
    
    // Update button states
    document.querySelectorAll('.trip-type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-type="${type}"]`).classList.add('active');
    
    // Show/hide return date field with animation
    const returnDateField = document.getElementById('returnDateField');
    if (type === 'oneway') {
        returnDateField.style.display = 'none';
        document.getElementById('returnDate').required = false;
    } else {
        returnDateField.style.display = 'block';
        returnDateField.style.animation = 'slideInRight 0.5s ease forwards';
        document.getElementById('returnDate').required = true;
    }
    
    // Update grid layout
    const searchGrid = document.querySelector('.search-form-grid');
    if (type === 'oneway') {
        searchGrid.style.gridTemplateColumns = '3fr auto 3fr 2fr 1fr';
    } else {
        searchGrid.style.gridTemplateColumns = '3fr auto 3fr 2fr 2fr 1fr';
    }
}

function swapCities() {
    const fromCity = document.getElementById('fromCity');
    const toCity = document.getElementById('toCity');
    const swapBtn = document.getElementById('swapBtn');
    
    if (!fromCity.value && !toCity.value) {
        showToast('Выберите города', 'Сначала выберите города отправления и назначения', 'error');
        return;
    }
    
    if (isSwapping) return;
    
    isSwapping = true;
    
    // Add rotation animation to swap button
    swapBtn.style.transform = 'scale(1.1) rotate(180deg)';
    
    setTimeout(() => {
        const temp = fromCity.value;
        fromCity.value = toCity.value;
        toCity.value = temp;
        
        swapBtn.style.transform = '';
        isSwapping = false;
        
        if (fromCity.value || toCity.value) {
            showToast('Города поменяны местами', 'Маршрут успешно изменен');
        }
    }, 300);
}

function handleFlightSearch(event) {
    event.preventDefault();
    
    if (isSearching) return;
    
    const searchData = {
        from: document.getElementById('fromCity').value,
        to: document.getElementById('toCity').value,
        departure: document.getElementById('departureDate').value,
        return: document.getElementById('returnDate').value,
        passengers: document.getElementById('passengers').value
    };
    
    // Validation
    if (!searchData.from || !searchData.to || !searchData.departure) {
        showToast('Заполните все поля', 'Выберите города и дату вылета', 'error');
        return;
    }
    
    if (currentTripType === 'roundtrip' && !searchData.return) {
        showToast('Выберите дату возвращения', 'Для поездки туда и обратно нужна дата возвращения', 'error');
        return;
    }
    
    startSearch(searchData);
}

function startSearch(searchData) {
    isSearching = true;
    
    // Update search button
    const searchBtn = document.getElementById('searchBtn');
    const btnIcon = searchBtn.querySelector('.search-icon');
    const btnText = searchBtn.querySelector('.search-text');
    
    searchBtn.classList.add('loading');
    searchBtn.disabled = true;
    btnIcon.className = 'fas fa-spinner search-icon';
    btnText.textContent = 'Ищем билеты...';
    
    // Show loading overlay
    showLoadingOverlay();
    
    // Simulate search
    setTimeout(() => {
        finishSearch(searchData);
    }, 3000);
}

function finishSearch(searchData) {
    isSearching = false;
    
    // Reset search button
    const searchBtn = document.getElementById('searchBtn');
    const btnIcon = searchBtn.querySelector('.search-icon');
    const btnText = searchBtn.querySelector('.search-text');
    
    searchBtn.classList.remove('loading');
    searchBtn.disabled = false;
    btnIcon.className = 'fas fa-search search-icon';
    btnText.textContent = 'Найти билеты';
    
    // Hide loading overlay
    hideLoadingOverlay();
    
    // Show success message
    showToast('Поиск завершен!', `Найдено 15 рейсов ${searchData.from} → ${searchData.to}`, 'success');
    
    console.log('Search completed:', searchData);
}

function handleComplexRoute() {
    showToast('Сложный маршрут', 'Открываем конструктор сложных маршрутов...');
}

function handleLowPriceCalendar() {
    showToast('Календарь низких цен', 'Показываем самые выгодные даты для путешествий...');
}

// Destinations Functions - точная копия React версии
function populateDestinations() {
    const grid = document.getElementById('destinationsGrid');
    
    destinations.forEach((destination, index) => {
        const card = createDestinationCard(destination, index);
        grid.appendChild(card);
    });
}

function createDestinationCard(destination, index) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.style.animationDelay = `${index * 150}ms`;
    card.onclick = () => handleDestinationClick(destination);
    
    card.innerHTML = `
        <div class="destination-image">
            ${destination.emoji}
            <div class="destination-badges">
                ${destination.popular ? '<div class="destination-badge popular">🔥 Популярно</div>' : ''}
                <div class="destination-badge discount">${destination.discount}</div>
            </div>
            <div class="destination-location-icon">
                <i class="fas fa-map-marker-alt"></i>
            </div>
            <div class="destination-price-trend">
                <i class="fas fa-chart-line"></i>
                <span>Падает</span>
            </div>
            <div class="destination-info-overlay">
                <p>${destination.description}</p>
            </div>
        </div>
        <div class="destination-content">
            <div class="destination-header">
                <h3 class="destination-name">${destination.city}</h3>
                <div class="destination-plane">✈️</div>
            </div>
            <p class="destination-country">${destination.country}</p>
            <div class="destination-footer">
                <div>
                    <div class="destination-price">${destination.price}</div>
                    <div class="destination-currency">сум</div>
                </div>
                <div class="destination-emoji">${destination.emoji}</div>
            </div>
            <div class="destination-hover-line"></div>
        </div>
    `;
    
    return card;
}

function handleDestinationClick(destination) {
    showToast(`Поиск рейсов в ${destination.city}`, `Ищем лучшие предложения в ${destination.city}, ${destination.country}`);
    
    setTimeout(() => {
        showToast('Найдено 12 рейсов!', `Лучшая цена ${destination.price} сум`, 'success');
    }, 2000);
}

function handleViewAllDestinations() {
    showToast('Все направления', 'Открываем полный список направлений...');
}

// Features Functions - точная копия React версии
function populateFeatures() {
    const grid = document.getElementById('featuresGrid');
    
    features.forEach((feature, index) => {
        const card = createFeatureCard(feature, index);
        grid.appendChild(card);
    });
}

function createFeatureCard(feature, index) {
    const card = document.createElement('div');
    card.className = 'feature-card';
    card.style.animationDelay = `${index * 200}ms`;
    card.onclick = () => handleFeatureClick(feature);
    
    card.innerHTML = `
        <div class="feature-image">
            ${feature.emoji}
            <div class="feature-icon" style="background: ${feature.color}">
                <i class="${feature.icon}"></i>
            </div>
            <button class="feature-learn-more">
                Подробнее <i class="fas fa-arrow-right"></i>
            </button>
        </div>
        <div class="feature-content">
            <h3 class="feature-title">${feature.title}</h3>
            <p class="feature-description">${feature.description}</p>
        </div>
    `;
    
    return card;
}

function handleFeatureClick(feature) {
    showToast(feature.title, `Узнайте больше о: ${feature.description}`);
}

function populateStatistics() {
    const grid = document.getElementById('statisticsGrid');
    
    statistics.forEach((stat, index) => {
        const card = createStatCard(stat, index);
        grid.appendChild(card);
    });
}

function createStatCard(stat, index) {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.style.animationDelay = `${index * 150}ms`;
    card.onclick = () => handleStatClick(stat);
    
    card.innerHTML = `
        <div class="stat-card-content">
            <div class="stat-icon-container">
                <div class="stat-icon">
                    <i class="${stat.icon}"></i>
                </div>
            </div>
            <div class="stat-number">${stat.number}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `;
    
    return card;
}

function handleStatClick(stat) {
    showToast(stat.label, `ELEVEN Airlines: ${stat.number} - это результат нашей работы!`);
}

function handleLearnMore() {
    showToast('О компании ELEVEN', 'Узнайте больше о нашей истории и достижениях');
}

// Loyalty Program Functions - точная копия React версии
function populateLoyaltyTiers() {
    const container = document.getElementById('loyaltyTiers');
    
    loyaltyTiers.forEach((tier, index) => {
        const card = createLoyaltyTierCard(tier, index);
        container.appendChild(card);
    });
}

function createLoyaltyTierCard(tier, index) {
    const card = document.createElement('div');
    card.className = 'loyalty-tier';
    card.style.animationDelay = `${index * 200}ms`;
    card.onclick = () => handleTierClick(tier);
    
    const benefitsHTML = tier.benefits.map(benefit => `
        <div class="tier-benefit">
            <span>${benefit.label}</span>
            <span class="tier-benefit-value">${benefit.value}</span>
        </div>
    `).join('');
    
    card.innerHTML = `
        <div class="tier-icon" style="background: ${tier.color}">
            <i class="${tier.icon}"></i>
        </div>
        <h3 class="tier-name">${tier.name}</h3>
        <p class="tier-description">${tier.description}</p>
        <div class="tier-benefits">
            ${benefitsHTML}
        </div>
        <div class="tier-footer">
            <p class="tier-range">${tier.range}</p>
            <div class="tier-progress">
                <div class="tier-progress-bar" style="width: ${tier.progress}%"></div>
            </div>
        </div>
    `;
    
    return card;
}

function handleTierClick(tier) {
    showToast(`Статус ${tier.name}`, `Узнайте больше о привилегиях статуса ${tier.name}`);
}

function calculateMiles() {
    const routeSelect = document.getElementById('routeSelect');
    const classSelect = document.getElementById('classSelect');
    const milesResult = document.getElementById('milesResult');
    
    if (!routeSelect.value || !classSelect.value) {
        showToast('Выберите маршрут и класс', 'Для расчета миль нужно выбрать маршрут и класс обслуживания', 'error');
        return;
    }
    
    const baseMiles = parseInt(routeSelect.value);
    const multiplier = parseFloat(classSelect.value);
    const result = baseMiles * multiplier;
    
    milesResult.textContent = result;
    
    showToast('Мили рассчитаны!', `За этот полет вы получите ${result} миль`, 'success');
}

function openJoinProgramModal() {
    openModal('joinProgramModal');
}

function handleJoinProgramSubmit(event) {
    event.preventDefault();
    
    const data = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('programEmail').value,
        phone: document.getElementById('programPhone').value
    };
    
    if (!data.firstName || !data.lastName || !data.email || !data.phone) {
        showToast('Заполните все поля', 'Все поля обязательны для заполнения', 'error');
        return;
    }
    
    closeModal('joinProgramModal');
    showToast('Добро пожаловать в ELEVEN Miles!', `${data.firstName}, вы успешно присоединились к программе лояльности!`, 'success');
    
    // Clear form
    event.target.reset();
    
    // Show bonus notification
    setTimeout(() => {
        showToast('Бонус за регистрацию!', 'На ваш счет зачислено 1000 приветственных миль', 'success');
    }, 2000);
}

// Footer Functions - точная копия React версии
function handleSocialClick(platform) {
    showToast(platform, `Переходим на нашу страницу в ${platform}`);
}

function handleFooterLink(linkName) {
    showToast(linkName, `Переходим в раздел "${linkName}"`);
}

function handleContactClick(type, value) {
    showToast('Контактная информация', `${type}: ${value}`);
    
    // Copy to clipboard if supported
    if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(() => {
            setTimeout(() => {
                showToast('Скопировано!', `${type} скопирован в буфер обмена`);
            }, 500);
        });
    }
}

function handleNewsletterSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('newsletterEmail').value;
    
    if (!email) {
        showToast('Введите email', 'Для подписки на новости введите ваш email адрес', 'error');
        return;
    }
    
    showToast('Подписка оформлена!', 'Спасибо за подписку на новости ELEVEN Airlines', 'success');
    event.target.reset();
}

// Modal Functions - точная копия React версии
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Setup auth modal if needed
    if (modalId === 'authModal') {
        setupAuthModal();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function openAuthModal(mode) {
    currentAuthMode = mode;
    openModal('authModal');
}

function setupAuthModal() {
    const title = document.getElementById('authModalTitle');
    const formFields = document.getElementById('authFormFields');
    const submitBtn = document.getElementById('authSubmitBtn');
    const switchBtn = document.getElementById('authSwitchBtn');
    
    if (currentAuthMode === 'login') {
        title.textContent = 'Вход в аккаунт';
        submitBtn.textContent = 'Войти';
        switchBtn.textContent = 'Нет аккаунта? Зарегистрируйтесь';
        
        formFields.innerHTML = `
            <div class="form-field">
                <label>Email</label>
                <input type="email" name="email" class="modal-input" required>
            </div>
            <div class="form-field">
                <label>Пароль</label>
                <input type="password" name="password" class="modal-input" required>
            </div>
        `;
    } else {
        title.textContent = 'Регистрация';
        submitBtn.textContent = 'Зарегистрироваться';
        switchBtn.textContent = 'Уже есть аккаунт? Войдите';
        
        formFields.innerHTML = `
            <div class="form-row">
                <div class="form-field">
                    <label>Имя</label>
                    <input type="text" name="firstName" class="modal-input" required>
                </div>
                <div class="form-field">
                    <label>Фамилия</label>
                    <input type="text" name="lastName" class="modal-input" required>
                </div>
            </div>
            <div class="form-field">
                <label>Телефон</label>
                <input type="tel" name="phone" class="modal-input" placeholder="+998 90 123 45 67" required>
            </div>
            <div class="form-field">
                <label>Email</label>
                <input type="email" name="email" class="modal-input" required>
            </div>
            <div class="form-field">
                <label>Пароль</label>
                <input type="password" name="password" class="modal-input" required>
            </div>
            <div class="form-field">
                <label>Подтвердите пароль</label>
                <input type="password" name="confirmPassword" class="modal-input" required>
            </div>
        `;
    }
}

function switchAuthMode() {
    currentAuthMode = currentAuthMode === 'login' ? 'register' : 'login';
    setupAuthModal();
}

function handleAuthSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    
    if (currentAuthMode === 'register') {
        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');
        
        if (password !== confirmPassword) {
            showToast('Ошибка', 'Пароли не совпадают', 'error');
            return;
        }
        
        showToast('Регистрация успешна!', 'Добро пожаловать в ELEVEN Airlines', 'success');
    } else {
        showToast('Вход выполнен!', 'Добро пожаловать обратно', 'success');
    }
    
    closeModal('authModal');
    event.target.reset();
}

function showAppModal() {
    setTimeout(() => {
        openModal('appModal');
    }, 3000);
}

function handleBrowserDownload(browserName) {
    showToast(`Скачивание ${browserName}`, 'Перенаправляем на официальный сайт браузера...');
    
    const urls = {
        Chrome: 'https://www.google.com/chrome/',
        Firefox: 'https://www.mozilla.org/firefox/',
        Opera: 'https://www.opera.com/'
    };
    
    // In a real application, you would open the URL
    console.log(`Opening: ${urls[browserName]}`);
}

function handleAppDownload(store) {
    showToast(`Скачивание из ${store}`, 'Перенаправляем в магазин приложений...');
}

// Utility Functions - точная копия React версии
function showToast(title, message, type = 'info') {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    toast.innerHTML = `
        <div class="toast-header">
            <div class="toast-title">${title}</div>
            <button class="toast-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }
    }, 5000);
}

function showLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.add('active');
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.remove('active');
}

// Animation helpers - точная копия React версии
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Intersection Observer for animations - точная копия React версии
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animate counters
                if (entry.target.classList.contains('stat-number')) {
                    const target = entry.target.textContent.replace(/[^\d]/g, '');
                    if (target) {
                        animateCounter(entry.target, parseInt(target));
                    }
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all animated elements
    document.querySelectorAll('.destination-card, .feature-card, .stat-card, .loyalty-tier').forEach(el => {
        observer.observe(el);
    });
};

// Initialize observers when DOM is loaded
document.addEventListener('DOMContentLoaded', observeElements);