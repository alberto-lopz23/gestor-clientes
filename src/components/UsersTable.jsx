export default function UsersTable({ users = [] }) { // Default value para evitar errores si es undefined
  if (users.length === 0) {
    return <p className="text-center py-10 text-gray-500">No se encontraron usuarios.</p>;
  }

  return (
    <div className="overflow-x-auto mb-6"> {/* Contenedor para que sea responsivo en móviles */}
      <table className="w-full border rounded-lg overflow-hidden text-center">
        <thead className="bg-slate-200">
          <tr>
            {["Nombre", "Email", "Edad", "Ciudad", "Empresa"].map((header) => (
              <th key={header} className="p-3 text-sm font-semibold text-slate-700">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b hover:bg-slate-50 transition-colors">
              <td className="p-3 text-sm">
                {u.firstName} {u.lastName}
              </td>
              <td className="p-3 text-sm">{u.email}</td>
              <td className="p-3 text-sm">{u.age}</td>
              {/* Uso de Optional Chaining para evitar crashes */}
              <td className="p-3 text-sm">{u.address?.city || "N/A"}</td>
              <td className="p-3 text-sm">{u.company?.name || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}