// src/pages/DashboardPage.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

function DashboardPage() {
  const navigate = useNavigate();
  const role = (localStorage.getItem('role') || 'user').toLowerCase();
  const username = localStorage.getItem('username') || 'User';

  useEffect(() => {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  const onLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    window.dispatchEvent(new Event('auth'));
    navigate('/login', { replace: true });
  };

  return role === 'pelatih'
    ? <CoachHub onLogout={onLogout} />
    : <MemberHub username={username} role={role} onLogout={onLogout} />;
}

/* ---------- MEMBER (kosong + tombol navigasi) ---------- */
function MemberHub({ username, role, onLogout }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header
        role={role}
        onOpenUpload={() => navigate('/record')}
        onOpenMessages={() => navigate('/messages')}
        onGoRecordings={() => navigate('/recordings')}
        onLogout={onLogout}
      />

      <main className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-semibold mb-2">Hi, {username} 👋</h1>
        <p className="text-gray-400">Dashboard ini dikosongkan. Pilih fitur dari menu di atas.</p>

        {/* Quick links (opsional, bisa dihapus kalau mau super kosong) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/record')}
            className="rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 p-5 text-left"
          >
            <div className="text-lg font-medium">🎙️ Rekam / Upload</div>
            <div className="text-sm text-gray-400">Kirim rekaman suaramu.</div>
          </button>
          <button
            onClick={() => navigate('/messages')}
            className="rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 p-5 text-left"
          >
            <div className="text-lg font-medium">💬 Pesan</div>
            <div className="text-sm text-gray-400">Baca instruksi dari pelatih.</div>
          </button>
        </div>
      </main>
    </div>
  );
}

/* ---------- COACH (kosong + tombol navigasi) ---------- */
function CoachHub({ onLogout }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header
        role="pelatih"
        onOpenMessages={() => navigate('/messages')}
        onGoRecordings={() => navigate('/recordings')}
        onLogout={onLogout}
      />

      <main className="max-w-5xl mx-auto p-8">
        <h1 className="text-2xl font-semibold mb-2">Halo, Pelatih 👋</h1>
        <p className="text-gray-400">Dashboard ini dikosongkan. Gunakan menu untuk mengelola.</p>

        {/* Quick links (opsional) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/tasks/new')}
            className="rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 p-5 text-left"
          >
            <div className="text-lg font-medium">📝 Buat Tugas</div>
            <div className="text-sm text-gray-400">Kirim instruksi ke anggota.</div>
          </button>
          <button
            onClick={() => navigate('/messages')}
            className="rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 p-5 text-left"
          >
            <div className="text-lg font-medium">💬 Pesan</div>
            <div className="text-sm text-gray-400">Kirim & edit pesan ke anggota.</div>
          </button>
          <button
            onClick={() => navigate('/recordings')}
            className="rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 p-5 text-left"
          >
            <div className="text-lg font-medium">📁 Rekaman</div>
            <div className="text-sm text-gray-400">Lihat & putar rekaman anggota.</div>
          </button>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
