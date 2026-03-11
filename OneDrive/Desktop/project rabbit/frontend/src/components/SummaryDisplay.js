import React from 'react';

export default function SummaryDisplay({ text }) {
  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500 animate-fade-in">
      <h2 className="text-lg font-semibold mb-2">Latest Summary</h2>
      <pre className="whitespace-pre-wrap text-sm text-gray-800">{text}</pre>
    </div>
  );
}
