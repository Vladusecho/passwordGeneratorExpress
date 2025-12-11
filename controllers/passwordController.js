// Функция для генерации случайного пароля
const generatePassword = (length = 12, useNumbers = true, useSymbols = true) => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let validChars = chars;
  if (useNumbers) validChars += numbers;
  if (useSymbols) validChars += symbols;

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * validChars.length);
    password += validChars[randomIndex];
  }

  return password;
};

// Контроллеры (функции, которые обрабатывают запросы)

// 1. Генерация простого пароля (для GET /generate)
const getSimplePassword = (req, res) => {
  const password = generatePassword();
  res.json({ password: password, message: 'Простой пароль сгенерирован' });
};

// 2. Генерация кастомного пароля через query-параметры (GET /generate/custom?length=16&numbers=false)
const getCustomPassword = (req, res) => {
  const length = parseInt(req.query.length) || 12;
  const useNumbers = req.query.numbers !== 'false'; // true по умолчанию
  const useSymbols = req.query.symbols !== 'false'; // true по умолчанию

  // Простая валидация
  if (length > 50) {
    return res.status(400).json({ error: 'Длина пароля не может быть больше 50' });
  }

  const password = generatePassword(length, useNumbers, useSymbols);
  res.json({ 
    password: password, 
    length: length,
    numbers: useNumbers,
    symbols: useSymbols
  });
};

// 3. Генерация пароля через тело POST-запроса
const createPassword = (req, res) => {
  const { length, useNumbers, useSymbols } = req.body;
  
  const password = generatePassword(
    length || 12,
    useNumbers !== false, // по умолчанию true
    useSymbols !== false
  );

  res.json({ 
    password: password,
    yourRequest: req.body // Эхо-ответ, чтобы видеть, что отправили
  });
};

// 4. "Удаление" пароля (пример для DELETE) - просто демонстрация
const deletePassword = (req, res) => {
  const id = req.params.id; // Получаем ID из URL
  res.json({ message: `Пароль с ID ${id} (условно) удален из базы` });
};

module.exports = {
  getSimplePassword,
  getCustomPassword,
  createPassword,
  deletePassword
};