// src/components/UploadProcessModal.js
import React, { useState } from 'react';
import axios from 'axios';

function UploadProcessModal({ open, onClose, taskId, username, onDone }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  if (!open) return null;

  const handleProcess = async () => {
    if (!file) return;
    setErr('');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('username', username);
      if (taskId) fd.append('taskId', taskId);

      // ganti URL sesuai backend kamu
      const res = await axios.post('http://localhost:5000/api/classify', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 20000,
      });

      const label = (res.data?.label || res.data?.voice_type || '').toUpperCase(); // "ALTO"/"SOPRAN"
      if (!label) throw new Error('Response tidak berisi label');

      onDone({ label, file }); // lempar ke parent
      setLoading(false);
      onClose();
    } catch (e) {
      setLoading(false);
      setErr(e?.response?.data?.error || e.message || 'Gagal memproses audio');
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6">
          <h3 className="text-lg font-semibold mb-1">Proses Rekaman</h3>
          <p className="text-sm text-gray-500 mb-4">Pilih file audio (.mp3/.wav), lalu klik <b>Proses</b>.</p>

          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-pink-500 file:text-white hover:file:bg-pink-600"
          />

          {file && (
            <div className="text-xs text-gray-600 mt-2">
              File: <b>{file.name}</b>
            </div>
          )}
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2 mt-3">
              {err}
            </div>
          )}

          <div className="flex justify-end gap-2 mt-5">
            <button onClick={onClose} className="px-3 py-2 rounded border">Batal</button>
            <button
              onClick={handleProcess}
              disabled={!file || loading}
              className="px-4 py-2 rounded bg-emerald-600 text-white disabled:opacity-50"
            >
              {loading ? 'Memproses…' : 'Proses'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadProcessModal;
