import React, { useState } from 'react';

function Header({ role = 'user', onOpenUpload, onOpenMessages, onGoRecordings, onLogout }) {
  const [open, setOpen] = useState(false);
  const isCoach = role.toLowerCase() === 'pelatih';

  const MenuBtn = ({ children, onClick }) => (
    <button onClick={onClick} className="px-3 py-2 rounded hover:bg-white/10">
      {children}
    </button>
  );

  return (
    <header className="bg-pink-500 text-white px-4 py-3 flex items-center justify-between shadow">
      <h1 className="text-lg font-semibold">Frequentune</h1>

      {/* Desktop */}
      <nav className="hidden md:flex items-center gap-2">
        {!isCoach && <MenuBtn onClick={onOpenUpload}>🎙️ Upload Rekaman</MenuBtn>}
        <MenuBtn onClick={onOpenMessages}>💬 Pesan</MenuBtn>
        {isCoach && <MenuBtn onClick={onGoRecordings}>📁 Lihat Rekaman</MenuBtn>}
        <MenuBtn onClick={onLogout}>🚪 Logout</MenuBtn>
      </nav>

      {/* Hamburger */}
      <button
        className="md:hidden p-2 rounded hover:bg-white/10"
        onClick={() => setOpen(s => !s)}
        aria-label="menu"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="stroke-white">
          <path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-14 left-0 w-full bg-white text-gray-700 border-t md:hidden">
          {!isCoach && (
            <button onClick={() => { onOpenUpload(); setOpen(false); }}
                    className="block w-full text-left px-4 py-3 hover:bg-gray-50">🎙️ Upload Rekaman</button>
          )}
          <button onClick={() => { onOpenMessages(); setOpen(false); }}
                  className="block w-full text-left px-4 py-3 hover:bg-gray-50">💬 Pesan</button>
          {isCoach && (
            <button onClick={() => { onGoRecordings(); setOpen(false); }}
                    className="block w-full text-left px-4 py-3 hover:bg-gray-50">📁 Lihat Rekaman</button>
          )}
          <button onClick={() => { onLogout(); setOpen(false); }}
                  className="block w-full text-left px-4 py-3 hover:bg-gray-50">🚪 Logout</button>
        </div>
      )}
    </header>
  );
}

export default Header;
