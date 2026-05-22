import express from "express";
import cors from "cors";
import { use } from "react";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Начальные данные пользователей
let users = [
  { 
    id: 1, 
    firstName: "Иван", 
    lastName: "Иванов", 
    phone: "+7 (999) 123-45-67", 
    email: "ivan@example.com", 
    role: "admin", 
    password: "123456"
  },
  { 
    id: 2, 
    firstName: "Мария", 
    lastName: "Петрова", 
    phone: "+7 (999) 234-56-78", 
    email: "maria@example.com", 
    role: "user", 
    password: "123456"
  },
];

// Регистрация
app.post("/api/register", (req, res) => {
  const { firstName, lastName, phone, email, password, role } = req.body;
  
  // Проверка: существует ли пользователь с такой почтой
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "Пользователь с такой почтой уже существует" });
  }
  
  // Создаем нового пользователя
  const newUser = {
    id: Date.now(),
    firstName,
    lastName,
    phone,
    email,
    password,
    role: role || "user"
  };
  
  users.push(newUser);
  
  // Не отправляем пароль обратно
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({ message: "Регистрация успешна", user: userWithoutPassword });
});

// Авторизация (логин)
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  
  // Ищем пользователя
  const user = users.find(user => user.email === email && user.password === password);
  
  if (!user) {
    return res.status(401).json({ message: "Неверная почта или пароль" });
  }
  
  // Не отправляем пароль обратно
  const { password: _, ...userWithoutPassword } = user;
  res.json({ message: "Вход выполнен успешно", user: userWithoutPassword });
});

// Получить всех пользователей (для админа)
app.get("/api/users", (req, res) => {
  const usersWithoutPassword = users.map(({ password, ...user }) => user);
  res.json(usersWithoutPassword);
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});