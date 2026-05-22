interface PersonProps {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  role: string;
  password: string;
}

export const Person = (props: PersonProps) => {
  const { firstName, lastName, phone, email, role, password } = props;
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <h2 className="text-xl font-bold mb-2">
        {firstName} {lastName}
      </h2>
      <p className="text-gray-600">Телефон: {phone}</p>
      <p className="text-gray-600">Email: {email}</p>
      <p className="text-gray-600">
        Роль:
        <span
          className={
            role === "admin" ? "text-red-600 font-bold" : "text-blue-600"
          }
        >
          {role === "admin" ? " Админ" : " Пользователь"}
        </span>
      </p>
      <p className="text-gray-600">Пароль: {password}</p>
    </div>
  );
};
