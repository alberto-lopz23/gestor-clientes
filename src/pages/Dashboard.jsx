'use client';


import { useEffect, useState } from "react";
import Header from "@/components/Header";
import UsersTable from "@/components/UsersTable";
import Pagination from "@/components/Pagination";
import Loader from "@/components/Loader";
import { fetchUsers } from "@/services/api";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const limit = 10;

  useEffect(() => {
    loadUsers();
  }, [page]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await fetchUsers(page, limit);
      setUsers(data.users);
      setError(null);
    } catch {
      setError("Error cargando datos");
    } finally {
      setLoading(false);
    }
  };

  const filtered = users.filter((u) =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow text-sm text-gray-700">
        <Header search={search} setSearch={setSearch} />

        {loading && <Loader />}

        {error && <div className="text-center py-20 text-red-600">{error}</div>}

        {!loading && !error && (
          <>
            <UsersTable users={filtered} />
            <Pagination page={page} setPage={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
