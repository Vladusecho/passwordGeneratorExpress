const express = require('express');
const router = express.Router();
const {
  getSimplePassword,
  getCustomPassword,
  createPassword,
  deletePassword
} = require('../controllers/passwordController');

// 📌 Свой middleware (посредник)
// Он просто логирует в консоль информацию о каждом запросе к паролям
const requestLogger = (req, methodName) => {
  console.log(`[${new Date().toISOString()}] Вызван метод: ${methodName}`);
};

// Применяем middleware ко ВСЕМ маршрутам в этом файле
router.use((req, res, next) => {
  requestLogger(req, req.method + ' ' + req.url);
  next(); // Важно! Передаем управление следующей функции
});

// Маршруты:

// GET /passwords/generate -> Простой пароль
router.get('/generate', getSimplePassword);

// GET /passwords/generate/custom?length=10&numbers=false -> Кастомный пароль через Query-параметры
router.get('/generate/custom', getCustomPassword);

// POST /passwords -> Создание пароля через тело запроса (JSON)
router.post('/', createPassword);

// DELETE /passwords/:id -> Удаление (пример работы с params)
router.delete('/:id', deletePassword);

module.exports = router;