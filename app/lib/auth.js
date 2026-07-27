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
  {
    username: "Hamza",
    password: "hamza123",
    role: "Staff",
  },
  {
    username: "Ibrahim",
    password: "ibrahim123",
    role: "Staff",
  },
  {
    username: "Saad",
    password: "saad123",
    role: "Staff",
  },
  {
    username: "Ahsan",
    password: "ahsan123",
    role: "Staff",
  },
];

export function login(username, password) {
  return users.find(
    (user) =>
      user.username === username && user.password === password
  );
}