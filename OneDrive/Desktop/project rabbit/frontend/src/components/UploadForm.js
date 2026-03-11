import React from 'react';

export default function UploadForm({ onSubmit, setFile, setEmail }) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 p-4 bg-white rounded shadow-md">
      <div>
        <label className="block text-sm font-medium text-gray-700">CSV/XLSX</label>
        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={e => setFile(e.target.files[0])}
          className="mt-1 block w-full text-sm text-gray-900 file:rounded file:border-0 file:py-2 file:px-4 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Recipient email</label>
        <input
          type="email"
          onChange={e => setEmail(e.target.value)}
          className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
        />
      </div>
      <button
        type="submit"
        className="self-end inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition"
      >
        Send
      </button>
    </form>
  );
}
