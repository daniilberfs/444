const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// API для новостей
app.get('/api/news', (req, res) => {
    try {
        const newsFile = path.join(__dirname, 'data', 'news.json');
        if (fs.existsSync(newsFile)) {
            const news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));
            res.json(news);
        } else {
            res.json([]);
        }
    } catch (error) {
        res.json([]);
    }
});

app.post('/api/news', (req, res) => {
    try {
        const dataDir = path.join(__dirname, 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir);
        }
        
        const newsFile = path.join(dataDir, 'news.json');
        let news = [];
        
        if (fs.existsSync(newsFile)) {
            news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));
        }
        
        const newNews = {
            id: Date.now(),
            title: req.body.title,
            content: req.body.content,
            date: new Date().toLocaleDateString('ru-RU')
        };
        
        news.push(newNews);
        fs.writeFileSync(newsFile, JSON.stringify(news, null, 2));
        
        res.json({ success: true, news: newNews });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка сохранения новости' });
    }
});

app.delete('/api/news/:id', (req, res) => {
    try {
        const newsFile = path.join(__dirname, 'data', 'news.json');
        if (fs.existsSync(newsFile)) {
            let news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));
            news = news.filter(item => item.id != req.params.id);
            fs.writeFileSync(newsFile, JSON.stringify(news, null, 2));
        }
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка удаления новости' });
    }
});

// API для сотрудников
app.get('/api/staff', (req, res) => {
    try {
        const staffFile = path.join(__dirname, 'data', 'staff.json');
        if (fs.existsSync(staffFile)) {
            const staff = JSON.parse(fs.readFileSync(staffFile, 'utf8'));
            res.json(staff);
        } else {
            res.json([]);
        }
    } catch (error) {
        res.json([]);
    }
});

app.post('/api/staff', (req, res) => {
    try {
        const dataDir = path.join(__dirname, 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir);
        }
        
        const staffFile = path.join(dataDir, 'staff.json');
        let staff = [];
        
        if (fs.existsSync(staffFile)) {
            staff = JSON.parse(fs.readFileSync(staffFile, 'utf8'));
        }
        
        const newStaff = {
            id: Date.now(),
            name: req.body.name,
            rank: req.body.rank,
            callsign: req.body.callsign,
            position: req.body.position,
            department: req.body.department
        };
        
        staff.push(newStaff);
        fs.writeFileSync(staffFile, JSON.stringify(staff, null, 2));
        
        res.json({ success: true, staff: newStaff });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка сохранения сотрудника' });
    }
});

app.delete('/api/staff/:id', (req, res) => {
    try {
        const staffFile = path.join(__dirname, 'data', 'staff.json');
        if (fs.existsSync(staffFile)) {
            let staff = JSON.parse(fs.readFileSync(staffFile, 'utf8'));
            staff = staff.filter(item => item.id != req.params.id);
            fs.writeFileSync(staffFile, JSON.stringify(staff, null, 2));
        }
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка удаления сотрудника' });
    }
});

// Все маршруты ведут к index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🎄 Сервер запущен на порту ${PORT}`);
    console.log(`🎅 Сайт доступен по адресу: http://localhost:${PORT}`);
    console.log(`⚙️ Админ-панель доступна через кнопку в правом нижнем углу`);
});
