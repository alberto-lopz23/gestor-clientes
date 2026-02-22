export default function Pagination({ page, setPage, totalPages = 5}) { {/* totalPages es un valor fijo porque la API no devuelve el total */}
  return (
    <div className="flex justify-between items-center mt-6">
      <button
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 bg-black text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={page === 1}
      >
        ← Anterior
      </button>

      <span className="font-semibold">
        Página {page} de {totalPages}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 bg-black text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={page === totalPages}
      >
        Siguiente →
      </button>
    </div>
  );
}