// ===== НОВОГОДНИЕ ЭФФЕКТЫ =====
function createSnowflakes() {
    const snowContainer = document.createElement('div');
    snowContainer.className = 'snowflakes';
    document.body.appendChild(snowContainer);
    
    const snowflakeCount = 50;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowContainer.appendChild(snowflake);
    }
}

function createGarland() {
    const garland = document.createElement('div');
    garland.className = 'garland';
    
    const colors = ['#ff0000', '#00ff00', '#ffff00', '#0000ff', '#ff00ff', '#00ffff'];
    
    for (let i = 0; i < 20; i++) {
        const light = document.createElement('div');
        light.className = 'light';
        light.style.backgroundColor = colors[i % colors.length];
        light.style.animationDelay = (i * 0.1) + 's';
        garland.appendChild(light);
    }
    
    document.body.appendChild(garland);
}

// ===== МОБИЛЬНОЕ МЕНЮ =====
document.addEventListener('DOMContentLoaded', function() {
    createSnowflakes();
    createGarland();
    
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});

// ===== ПЛАВНАЯ ПРОКРУТКА =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== АНИМАЦИЯ ПРИ СКРОЛЛЕ =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .staff-card, .principle-card, .article').forEach(el => {
    observer.observe(el);
});

// ===== FAQ АККОРДЕОН =====
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const isVisible = answer.style.display === 'block';
        
        document.querySelectorAll('.faq-answer').forEach(a => {
            a.style.display = 'none';
        });
        
        if (!isVisible) {
            answer.style.display = 'block';
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.faq-answer').forEach(answer => {
        answer.style.display = 'none';
    });
});

// ===== ФИЛЬТРАЦИЯ СОТРУДНИКОВ =====
function filterStaff(department) {
    const staffCards = document.querySelectorAll('.staff-card');
    
    staffCards.forEach(card => {
        const cardDept = card.getAttribute('data-department');
        if (department === 'all' || cardDept === department) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== ФОРМА ЗАЯВКИ =====
function handleRecruitmentForm(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        discord: document.getElementById('discord').value,
        experience: document.getElementById('experience').value,
        motivation: document.getElementById('motivation').value
    };
    
    if (!formData.name || !formData.age || !formData.discord) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    console.log('Форма отправлена:', formData);
    alert('Заявка успешно отправлена! Мы свяжемся с вами в Discord.');
    
    event.target.reset();
}

// ===== АДМИН ПАНЕЛЬ С ПАРОЛЕМ =====
const ADMIN_PASSWORD = 'admin2026'; // Измените этот пароль!
let isAdminLoggedIn = false;
let adminModal = null;

function toggleAdminPanel() {
    if (!isAdminLoggedIn) {
        showLoginModal();
    } else {
        showAdminModal();
    }
}

function showLoginModal() {
    const loginModal = document.createElement('div');
    loginModal.className = 'admin-modal active';
    loginModal.id = 'loginModal';
    loginModal.innerHTML = `
        <div class="admin-content" style="max-width: 400px;">
            <h2>🔐 Вход в админ-панель</h2>
            <form id="loginForm">
                <input type="password" id="adminPassword" placeholder="Введите пароль" required 
                       style="width: 100%; padding: 1rem; margin-bottom: 1rem; border: 1px solid var(--border-color); 
                              border-radius: 5px; background: var(--bg-dark); color: var(--text-light); font-size: 1rem;">
                <button type="submit" style="width: 100%; padding: 1rem; background: var(--accent-color); 
                                            color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 1rem;">
                    Войти
                </button>
                <button type="button" onclick="closeLoginModal()" style="width: 100%; padding: 1rem; margin-top: 0.5rem; 
                                                                       background: #666; color: white; border: none; 
                                                                       border-radius: 5px; cursor: pointer;">
                    Отмена
                </button>
            </form>
        </div>
    `;
    document.body.appendChild(loginModal);
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const password = document.getElementById('adminPassword').value;
        if (password === ADMIN_PASSWORD) {
            isAdminLoggedIn = true;
            localStorage.setItem('adminLoggedIn', 'true');
            closeLoginModal();
            showAdminModal();
        } else {
            alert('Неверный пароль!');
        }
    });
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) modal.remove();
}

function showAdminModal() {
    if (!adminModal) {
        adminModal = document.createElement('div');
        adminModal.className = 'admin-modal';
        adminModal.id = 'adminModal';
        adminModal.innerHTML = `
            <div class="admin-content">
                <h2>⚙️ Админ-панель</h2>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: var(--accent-color); margin-bottom: 1rem;">📝 Управление новостями</h3>
                    <form class="admin-form" id="newsForm">
                        <input type="text" id="newsTitle" placeholder="Заголовок новости" required>
                        <textarea id="newsContent" rows="4" placeholder="Содержание новости" required></textarea>
                        <button type="submit">Добавить новость</button>
                    </form>
                    
                    <h4 style="margin-top: 1.5rem; margin-bottom: 1rem;">Текущие новости:</h4>
                    <div class="news-list" id="newsList"></div>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: var(--accent-color); margin-bottom: 1rem;">👥 Управление сотрудниками</h3>
                    <form class="admin-form" id="staffForm">
                        <input type="text" id="staffName" placeholder="Имя сотрудника" required>
                        <input type="text" id="staffRank" placeholder="Звание" required>
                        <input type="text" id="staffCallsign" placeholder="Позывной" required>
                        <input type="text" id="staffPosition" placeholder="Должность" required>
                        <select id="staffDepartment" style="width: 100%; padding: 0.8rem; margin-bottom: 1rem; 
                                                           border: 1px solid var(--border-color); border-radius: 5px; 
                                                           background: var(--bg-dark); color: var(--text-light);">
                            <option value="command">Командование</option>
                            <option value="uc">Учебный центр</option>
                            <option value="patrol">Патрульная служба</option>
                        </select>
                        <button type="submit">Добавить сотрудника</button>
                    </form>
                    
                    <h4 style="margin-top: 1.5rem; margin-bottom: 1rem;">Текущие сотрудники:</h4>
                    <div class="news-list" id="staffList"></div>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: var(--accent-color); margin-bottom: 1rem;">🎨 Редактирование контента</h3>
                    <button onclick="editPageContent()" style="width: 100%; padding: 1rem; background: #4CAF50; 
                                                              color: white; border: none; border-radius: 5px; 
                                                              cursor: pointer; margin-bottom: 0.5rem;">
                        ✏️ Редактировать текст на страницах
                    </button>
                    <button onclick="changeColors()" style="width: 100%; padding: 1rem; background: #2196F3; 
                                                            color: white; border: none; border-radius: 5px; 
                                                            cursor: pointer; margin-bottom: 0.5rem;">
                        🎨 Изменить цвета сайта
                    </button>
                    <button onclick="toggleSnow()" style="width: 100%; padding: 1rem; background: #FF9800; 
                                                          color: white; border: none; border-radius: 5px; 
                                                          cursor: pointer; margin-bottom: 0.5rem;">
                        ❄️ Вкл/Выкл снег
                    </button>
                </div>
                
                <div style="display: flex; gap: 1rem;">
                    <button onclick="logoutAdmin()" style="flex: 1; padding: 1rem; background: #f44336; 
                                                           color: white; border: none; border-radius: 5px; 
                                                           cursor: pointer;">
                        🚪 Выйти
                    </button>
                    <button onclick="closeAdminPanel()" style="flex: 1; padding: 1rem; background: #666; 
                                                               color: white; border: none; border-radius: 5px; 
                                                               cursor: pointer;">
                        Закрыть
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(adminModal);
        
        document.getElementById('newsForm').addEventListener('submit', addNews);
        document.getElementById('staffForm').addEventListener('submit', addStaff);
    }
    
    adminModal.classList.add('active');
    loadNews();
    loadStaff();
}

function closeAdminPanel() {
    if (adminModal) {
        adminModal.classList.remove('active');
    }
}

function logoutAdmin() {
    isAdminLoggedIn = false;
    localStorage.removeItem('adminLoggedIn');
    closeAdminPanel();
    alert('Вы вышли из админ-панели');
}

// ===== УПРАВЛЕНИЕ НОВОСТЯМИ =====
function addNews(event) {
    event.preventDefault();
    
    const title = document.getElementById('newsTitle').value;
    const content = document.getElementById('newsContent').value;
    
    let news = JSON.parse(localStorage.getItem('news') || '[]');
    news.push({
        id: Date.now(),
        title: title,
        content: content,
        date: new Date().toLocaleDateString('ru-RU')
    });
    
    localStorage.setItem('news', JSON.stringify(news));
    
    document.getElementById('newsTitle').value = '';
    document.getElementById('newsContent').value = '';
    
    loadNews();
    alert('Новость добавлена!');
}

function loadNews() {
    const newsList = document.getElementById('newsList');
    const news = JSON.parse(localStorage.getItem('news') || '[]');
    
    if (news.length === 0) {
        newsList.innerHTML = '<p style="opacity: 0.7;">Новостей пока нет</p>';
        return;
    }
    
    newsList.innerHTML = news.map(item => `
        <div class="news-item">
            <h4>${item.title}</h4>
            <p>${item.content}</p>
            <small style="opacity: 0.7;">${item.date}</small>
            <br>
            <button class="delete-btn" onclick="deleteNews(${item.id})">Удалить</button>
        </div>
    `).join('');
}

function deleteNews(id) {
    let news = JSON.parse(localStorage.getItem('news') || '[]');
    news = news.filter(item => item.id !== id);
    localStorage.setItem('news', JSON.stringify(news));
    loadNews();
}

// ===== УПРАВЛЕНИЕ СОТРУДНИКАМИ =====
function addStaff(event) {
    event.preventDefault();
    
    const staff = {
        id: Date.now(),
        name: document.getElementById('staffName').value,
        rank: document.getElementById('staffRank').value,
        callsign: document.getElementById('staffCallsign').value,
        position: document.getElementById('staffPosition').value,
        department: document.getElementById('staffDepartment').value
    };
    
    let staffList = JSON.parse(localStorage.getItem('staff') || '[]');
    staffList.push(staff);
    
    localStorage.setItem('staff', JSON.stringify(staffList));
    
    document.getElementById('staffName').value = '';
    document.getElementById('staffRank').value = '';
    document.getElementById('staffCallsign').value = '';
    document.getElementById('staffPosition').value = '';
    
    loadStaff();
    alert('Сотрудник добавлен!');
}

function loadStaff() {
    const staffList = document.getElementById('staffList');
    const staff = JSON.parse(localStorage.getItem('staff') || '[]');
    
    if (staff.length === 0) {
        staffList.innerHTML = '<p style="opacity: 0.7;">Сотрудников пока нет</p>';
        return;
    }
    
    staffList.innerHTML = staff.map(item => `
        <div class="news-item">
            <h4>${item.name}</h4>
            <p>${item.rank} - ${item.position}</p>
            <p style="opacity: 0.7;">Позывной: ${item.callsign}</p>
            <button class="delete-btn" onclick="deleteStaff(${item.id})">Удалить</button>
        </div>
    `).join('');
}

function deleteStaff(id) {
    let staff = JSON.parse(localStorage.getItem('staff') || '[]');
    staff = staff.filter(item => item.id !== id);
    localStorage.setItem('staff', JSON.stringify(staff));
    loadStaff();
}

// ===== РЕДАКТИРОВАНИЕ КОНТЕНТА =====
function editPageContent() {
    alert('Режим редактирования:\n\n1. Нажмите на любой текст на сайте\n2. Измените его\n3. Нажмите Enter для сохранения\n\nДля выхода нажмите ESC');
    
    document.addEventListener('click', function enableEditing(e) {
        if (e.target.tagName === 'P' || e.target.tagName === 'H1' || e.target.tagName === 'H2' || 
            e.target.tagName === 'H3' || e.target.tagName === 'SPAN') {
            e.target.contentEditable = true;
            e.target.focus();
            
            e.target.addEventListener('blur', function() {
                this.contentEditable = false;
                saveContent();
            });
            
            e.target.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.blur();
                }
                if (e.key === 'Escape') {
                    this.contentEditable = false;
                }
            });
        }
    }, { once: true });
}

function saveContent() {
    const content = document.body.innerHTML;
    localStorage.setItem('pageContent', content);
    alert('Изменения сохранены!');
}

// ===== ИЗМЕНЕНИЕ ЦВЕТОВ =====
function changeColors() {
    const primaryColor = prompt('Введите основной цвет (например: #1a1a2e):', '#1a1a2e');
    const accentColor = prompt('Введите акцентный цвет (например: #e94560):', '#e94560');
    
    if (primaryColor && accentColor) {
        document.documentElement.style.setProperty('--primary-color', primaryColor);
        document.documentElement.style.setProperty('--accent-color', accentColor);
        
        localStorage.setItem('customColors', JSON.stringify({
            primary: primaryColor,
            accent: accentColor
        }));
        
        alert('Цвета изменены!');
    }
}

// ===== ВКЛ/ВЫКЛ СНЕГ =====
function toggleSnow() {
    const snowflakes = document.querySelector('.snowflakes');
    if (snowflakes) {
        snowflakes.style.display = snowflakes.style.display === 'none' ? 'block' : 'none';
    }
}

// ===== ЗАГРУЗКА СОХРАНЕННЫХ ДАННЫХ =====
document.addEventListener('DOMContentLoaded', function() {
    // Проверяем сохраненную авторизацию
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        isAdminLoggedIn = true;
    }
    
    // Загружаем сохраненные цвета
    const savedColors = JSON.parse(localStorage.getItem('customColors'));
    if (savedColors) {
        document.documentElement.style.setProperty('--primary-color', savedColors.primary);
        document.documentElement.style.setProperty('--accent-color', savedColors.accent);
    }
    
    // Создаем кнопку админки
    const adminPanel = document.createElement('div');
    adminPanel.className = 'admin-panel';
    adminPanel.innerHTML = '<button class="admin-btn" onclick="toggleAdminPanel()" title="Админ-панель">⚙️</button>';
    document.body.appendChild(adminPanel);
});

console.log('✅ Amazinh MP Site JavaScript загружен');
