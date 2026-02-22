export default function Header({ search, setSearch }) {
  return (
    <header className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">
        Panel Empresarial - Clientes
      </h1>

      <input
        placeholder="Buscar cliente..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded-lg w-64"
      />
    </header>
  );
}