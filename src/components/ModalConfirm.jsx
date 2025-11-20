import React from "react";

export default function ModalConfirm({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="max-w-md w-full glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
        <p className="text-sm text-muted mt-2">{message}</p>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onCancel} className="btn border">Cancel</button>
          <button onClick={onConfirm} className="btn bg-red-500 text-white">Confirm</button>
        </div>
      </div>
    </div>
  );
}
