export const fetchUsers = async (page, limit) => {
  const skip = (page - 1) * limit;

  const res = await fetch(
    `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
  );

  if (!res.ok) throw new Error("Error cargando usuarios");

  return res.json();
};