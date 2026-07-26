export const users = [
  {
    username: "admin",
    password: "admin123",
    role: "Administrator",
  },
  {
    username: "Armughan",
    password: "armughan123",
    role: "Manager",
  },
  {
    username: "Azan",
    password: "azan123",
    role: "Staff",
  },
];

export function login(username, password) {
  return users.find(
    (user) =>
      user.username === username && user.password === password
  );
}