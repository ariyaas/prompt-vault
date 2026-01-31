import { useState } from "react";
import { createUserAPI } from "../api/user.api";

const UserModal = ({ isOpen, onClose, onSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  const handleCreate = async () => {
    await createUserAPI({ username, password });
    setUsername("");
    setPassword("");
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-6 rounded-xl w-96 space-y-4">

        <h2 className="text-lg font-bold">Create User</h2>

        <input
          placeholder="Username"
          className="w-full border p-2 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 border rounded">
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-3 py-1 bg-maroon text-white rounded"
          >
            Create
          </button>
        </div>

      </div>

    </div>
  );
};

export default UserModal;
