"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);

  const deleteUser = async (id: number) => {
    const response = await fetch(`http://127.0.0.1:8000/delete-user/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    alert(result.message);

    setUsers(users.filter((u) => u.id !== id));
  };
  const makeAdmin = async (id: number) => {
    const response = await fetch(`http://127.0.0.1:8000/make-admin/${id}`, {
      method: "PUT",
    });

    const result = await response.json();

    alert(result.message);

    setUsers(users.map((u) => (u.id === id ? { ...u, role: "admin" } : u)));
  };
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(savedUser);

    if (user.role !== "admin") {
      alert("Access Denied");
      router.push("/");
      return;
    }

    fetch("http://127.0.0.1:8000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold">Total Users: {users.length}</h2>
      </div>

      <table className="border w-full">
        <thead>
          <tr className="border bg-gray-100">
            <th className="p-2">ID</th>
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Role</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border">
              <td className="p-2">{user.id}</td>
              <td className="p-2">{user.name}</td>
              <td className="p-2">{user.email}</td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">
                {user.role !== "admin" && (
                  <button
                    onClick={() => makeAdmin(user.id)}
                    className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                  >
                    Make Admin
                  </button>
                )}

                <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
