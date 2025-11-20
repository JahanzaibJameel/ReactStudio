import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ModalConfirm from "../components/ModalConfirm";

export default function AdminPanel() {
  const { users = [], posts = [], changeUserRole } = useAuth();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pending, setPending] = useState(null);

  const onChangeRole = (userId, role) => {
    setPending({ type: "role", userId, role });
    setConfirmOpen(true);
  };

  const doConfirm = () => {
    if (pending?.type === "role") changeUserRole(pending.userId, pending.role);
    setConfirmOpen(false);
    setPending(null);
  };

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass card lg:col-span-1">
          <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">Users</h3>
          <div className="space-y-3">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between p-3 rounded-md border">
                <div>
                  <div className="font-medium">{u.name}</div>
                  <div className="text-sm text-muted">{u.email}</div>
                </div>
                <div>
                  <select value={u.role} onChange={(e) => onChangeRole(u.id, e.target.value)} className="p-2 rounded-md border">
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass card lg:col-span-2">
          <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">Posts</h3>
          <div className="space-y-3">
            {posts.map((p) => (
              <div key={p.id} className="flex items-start justify-between p-3 rounded-md border">
                <div>
                  <div className="font-medium">{p.title}</div>
                  <div className="text-sm text-muted">{p.content.slice(0, 120)}</div>
                </div>
                <div>
                  <button onClick={() => {
                    if (confirm("Delete this post?")) {
                      const s = JSON.parse(localStorage.getItem("myAppData_v1"));
                      s.posts = s.posts.filter(pp => pp.id !== p.id);
                      localStorage.setItem("myAppData_v1", JSON.stringify(s));
                      window.dispatchEvent(new Event("storage"));
                    }
                  }} className="btn bg-red-500 text-white">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ModalConfirm
        open={confirmOpen}
        title="Confirm role change"
        message="Are you sure you want to change this user's role?"
        onConfirm={doConfirm}
        onCancel={() => { setConfirmOpen(false); setPending(null); }}
      />
    </div>
  );
}
