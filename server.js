const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Статические файлы
app.use(express.static(path.join(__dirname)));

// Все маршруты ведут к index.html (SPA)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🎄 Сервер запущен на порту ${PORT}`);
    console.log(`🎅 Сайт доступен по адресу: http://localhost:${PORT}`);
});