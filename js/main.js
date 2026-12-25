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
    // Новогодние эффекты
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

// ===== АДМИН ПАНЕЛЬ =====
let adminModal = null;

function toggleAdminPanel() {
    if (!adminModal) {
        adminModal = document.createElement('div');
        adminModal.className = 'admin-modal';
        adminModal.innerHTML = `
            <div class="admin-content">
                <h2>🎄 Админ-панель</h2>
                
                <h3 style="margin-top: 1.5rem; margin-bottom: 1rem;">Добавить новость</h3>
                <form class="admin-form" id="newsForm">
                    <input type="text" id="newsTitle" placeholder="Заголовок новости" required>
                    <textarea id="newsContent" rows="4" placeholder="Содержание новости" required></textarea>
                    <button type="submit">Добавить новость</button>
                </form>
                
                <h3 style="margin-top: 2rem; margin-bottom: 1rem;">Текущие новости</h3>
                <div class="news-list" id="newsList"></div>
                
                <button onclick="closeAdminPanel()" style="margin-top: 2rem; background: #666;">Закрыть</button>
            </div>
        `;
        document.body.appendChild(adminModal);
        
        document.getElementById('newsForm').addEventListener('submit', addNews);
    }
    
    adminModal.classList.add('active');
    loadNews();
}

function closeAdminPanel() {
    if (adminModal) {
        adminModal.classList.remove('active');
    }
}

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

// Создаем кнопку админки
document.addEventListener('DOMContentLoaded', function() {
    const adminPanel = document.createElement('div');
    adminPanel.className = 'admin-panel';
    adminPanel.innerHTML = '<button class="admin-btn" onclick="toggleAdminPanel()" title="Админ-панель">⚙️</button>';
    document.body.appendChild(adminPanel);
});

console.log('✅ Amazinh MP Site JavaScript загружен');