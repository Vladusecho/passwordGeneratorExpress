const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Импортируем наши маршруты
const passwordRoutes = require('./routes/passwordRoutes');

// 📌 Middleware для обработки JSON (чтобы читать тело POST-запроса)
app.use(express.json());

// 📌 Middleware для обработки данных из форм (urlencoded)
app.use(express.urlencoded({ extended: true }));

// 📌 Middleware для раздачи статических файлов (клиентская часть)
// Все файлы в папке 'public' будут доступны по корневому URL
// Например: http://localhost:3000/index.html
app.use(express.static('public'));

// 📌 Подключаем маршруты
// Все маршруты из passwordRoutes будут начинаться с '/passwords'
app.use('/passwords', passwordRoutes);

// 📌 Простой корневой маршрут (домашняя страница API)
app.get('/', (req, res) => {
  res.send(`
    <h1>🔐 Генератор паролей API</h1>
    <p>Доступные эндпоинты:</p>
    <ul>
      <li><strong>GET</strong> <a href="/passwords/generate">/passwords/generate</a> - простой пароль</li>
      <li><strong>GET</strong> <a href="/passwords/generate/custom?length=16&symbols=false">/passwords/generate/custom?length=16&symbols=false</a> - кастомный пароль</li>
      <li><strong>POST</strong> /passwords (используй Postman или форму на главной)</li>
      <li><strong>DELETE</strong> /passwords/:id (пример)</li>
    </ul>
    <p>Перейди на <a href="/index.html">главную страницу</a> для тестовой формы.</p>
  `);
});

// 📌 Обработка 404 (если маршрут не найден)
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// 🚀 Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
});