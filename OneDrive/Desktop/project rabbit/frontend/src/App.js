import React, { useState } from 'react';
import axios from 'axios';
import UploadForm from './components/UploadForm';
import SummaryDisplay from './components/SummaryDisplay';
import HistoryList from './components/HistoryList';

export default function App() {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const [lastSummary, setLastSummary] = useState('');
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    try {
      const res = await axios.get('/api/uploads');
      setHistory(res.data.uploads || []);
    } catch (e) {
      console.warn('failed to load history', e);
    }
  };

  React.useEffect(() => {
    loadHistory();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !email) return;
    setStatus('Uploading...');
    const form = new FormData();
    form.append('file', file);
    form.append('email', email);
    try {
      const res = await axios.post('/api/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus('Success! Check your email.');
      if (res.data.summary) setLastSummary(res.data.summary);
      loadHistory();
    } catch (err) {
      console.error('upload failed', err);
      if (err.response) {
        setStatus(`Error: ${err.response.status} ${err.response.data.error || err.response.statusText}`);
      } else {
        setStatus('Error performing upload');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Sales Insight Automator</h1>
      <UploadForm onSubmit={handleSubmit} setFile={setFile} setEmail={setEmail} />
      <p className="mt-2 text-sm text-gray-600">{status}</p>
      {lastSummary && <SummaryDisplay text={lastSummary} />}
      {history.length > 0 && <HistoryList items={history} />}
    </div>
  );
}
