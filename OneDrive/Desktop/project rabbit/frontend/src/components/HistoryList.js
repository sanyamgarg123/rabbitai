import React from 'react';

export default function HistoryList({ items }) {
  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold mb-2">History</h2>
      <ul className="space-y-2">
        {items.map(u => (
          <li key={u._id} className="flex justify-between bg-white p-2 rounded shadow-sm hover:bg-blue-50 transition">
            <span>{new Date(u.createdAt).toLocaleString()}</span>
            <span className="text-blue-600">{u.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
