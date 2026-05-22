import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Text } from "../components/Text";
import { Person } from "../components/Item";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { Modal } from "../components/Modal";

export const Home = () => {
  const [user, setUser] = useState<any>(null);
  const [persons, setPersons] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [newPerson, setNewPerson] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    role: "user",
    password: "",
  });

  useEffect(() => {
    if (user) {
      fetchPersons();
    }
  }, [user]);

  //Пусть останется оно мне нраица
  // const handleAddPerson = async () => {
  //   const { firstName, lastName, phone, email, role, password } = newPerson;

  //   if (!firstName || !lastName || !phone || !email || !password) {
  //     alert("Заполните все поля!");
  //     return;
  //   }

  //   const response = await fetch("http://localhost:5000/api/persons", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify(newPerson),
  //   });

  //   const addedPerson = await response.json();
  //   setPersons([...persons, addedPerson]);
  //   setNewPerson({
  //     firstName: "",
  //     lastName: "",
  //     phone: "",
  //     email: "",
  //     role: "user",
  //     password: "",
  //   });
  //   setIsModalOpen(false);
  // };

  const handleAddPerson = async () => {
    const { firstName, lastName, phone, email, role, password } = newPerson;

    if (!firstName || !lastName || !phone || !email || !password) {
      alert("Заполните все поля!");
      return;
    }

    const response = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPerson),
    });

    const data = await response.json();
    if (response.ok) {
      setPersons([...persons, data.user]);
      setNewPerson({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        role: "user",
        password: "",
      });
      setIsModalOpen(false);
    } else {
      alert(data.message);
    }
  };

  const fetchPersons = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users");
      const data = await response.json();
      setPersons([...persons, ...data]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleLogin = (loggedInUser: any) => {
    setUser(loggedInUser);
  };

  const handleRegister = (newUser: any) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100">
        {showLogin ? (
          <Login onLogin={handleLogin} />
        ) : (
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => setShowLogin(true)}
          />
        )}
        <div className="text-center mt-4">
          <button
            onClick={() => setShowLogin(!showLogin)}
            className="text-blue-600 hover:underline"
          >
            {showLogin
              ? "Нет аккаунта? Зарегистрироваться"
              : "Уже есть аккаунт? Войти"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      Home
      <Text size="large" color="secondary" weight="normal">
        <p>Этот текст должен отображаться</p>
      </Text>
      <Input
        size="small"
        variant="outlined"
        placeholder="Hmmmm"
        disabled={false}
      ></Input>
      <Button
        color="primary"
        size="small"
        title="Добавить товар"
        onClick={() => console.log("Кнопка нажата")}
        disabled={false}
      ></Button>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Список пользователей</h1>
          <p className="text-gray-600">
            Добро пожаловать, {user.firstName} {user.lastName} (
            {user.role === "admin" ? "Админ" : "Пользователь"})
          </p>
        </div>
        <div className="flex gap-3">
          {user.role === "admin" && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              + Добавить пользователя
            </button>
          )}
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Выйти
          </button>
        </div>
      </div>
      {/* Список пользователей */}
      {persons.length === 0 ? (
        <div className="text-center text-gray-500 py-8">Нет пользователей</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {persons.map((person: any) => (
            <div key={person.id} className="relative">
              <Person
                firstName={person.firstName}
                lastName={person.lastName}
                phone={person.phone}
                email={person.email}
                role={person.role}
                password="***"
              />
            </div>
          ))}
        </div>
      )}
      {/* Модалка для добавления пользователя (только для админа) */}
      {user.role === "admin" && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h2 className="text-xl font-bold mb-4">Добавить пользователя</h2>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Имя"
              value={newPerson.firstName}
              onChange={(e) =>
                setNewPerson({ ...newPerson, firstName: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />

            <input
              type="text"
              placeholder="Фамилия"
              value={newPerson.lastName}
              onChange={(e) =>
                setNewPerson({ ...newPerson, lastName: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />

            <input
              type="tel"
              placeholder="Телефон"
              value={newPerson.phone}
              onChange={(e) =>
                setNewPerson({ ...newPerson, phone: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />

            <input
              type="email"
              placeholder="Email"
              value={newPerson.email}
              onChange={(e) =>
                setNewPerson({ ...newPerson, email: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />

            <select
              value={newPerson.role}
              onChange={(e) =>
                setNewPerson({ ...newPerson, role: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="user">Пользователь</option>
              <option value="admin">Админ</option>
            </select>

            <input
              type="password"
              placeholder="Пароль"
              value={newPerson.password}
              onChange={(e) =>
                setNewPerson({ ...newPerson, password: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />

            <button
              onClick={handleAddPerson}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              Добавить
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};
