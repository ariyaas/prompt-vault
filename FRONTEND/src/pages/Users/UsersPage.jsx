

import { useEffect, useState } from "react";
import {
  getUsersAPI,
  toggleUserStatusAPI,
  deleteUserAPI
} from "../../api/user.api";
import UserModal from "../../components/UserModal";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const loadUsers = async () => {
    const res = await getUsersAPI();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleStatus = async (id) => {
    await toggleUserStatusAPI(id);
    loadUsers();
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    await deleteUserAPI(id);
    loadUsers();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">

      {/* HEADER */}
     <div className="flex items-center justify-between gap-3">

        <h1 className="text-lg sm:text-2xl font-bold text-gray-800 leading-tight">

          Users Management
        </h1>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-maroon text-white
px-3 py-1.5 sm:px-4 sm:py-2
rounded-lg text-xs sm:text-sm"

        >
          + Add User
        </button>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="space-y-3 md:hidden">
        {users.map((u) => (
          <div
            key={u._id}
            className="bg-white rounded-xl shadow p-4 space-y-2"
          >
            <div className="flex justify-between items-center">
              <p className="font-medium">{u.username}</p>

              <span
                className={`px-2 py-1 rounded text-xs font-medium
                ${u.active
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
                }`}
              >
                {u.active ? "Active" : "Disabled"}
              </span>
            </div>

            <p className="text-sm text-gray-500 capitalize">
              Role: {u.role}
            </p>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => toggleStatus(u._id)}
                className="text-blue-600 text-sm"
              >
                Toggle
              </button>

              <button
                onClick={() => deleteUser(u._id)}
                className="text-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">

          <thead className="bg-gray-50">
            <tr className="text-left text-gray-600">
              <th className="p-4">Username</th>
              <th>Status</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t">

                <td className="p-4 font-medium">
                  {u.username}
                </td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium
                    ${u.active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                    }`}
                  >
                    {u.active ? "Active" : "Disabled"}
                  </span>
                </td>

                <td className="capitalize">{u.role}</td>

                <td className="space-x-3">

                  <button
                    onClick={() => toggleStatus(u._id)}
                    className="text-blue-600 hover:underline"
                  >
                    Toggle
                  </button>

                  <button
                    onClick={() => deleteUser(u._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* MODAL */}
      <UserModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={loadUsers}
      />
    </div>
  );
};

export default UsersPage;
