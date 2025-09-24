import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/1.png';

function LoginPage() {
  const navigate = useNavigate();
  const [npm, setNpm] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          npm,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ simpan data login ke localStorage
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("npm", data.npm);
        localStorage.setItem("nama", data.nama);
        localStorage.setItem("role", data.role);

        // ✅ redirect sesuai role (backend: pelatih / anggota)
        if (data.role === "pelatih") {
          navigate("/pelatih-dashboard");
        } else if (data.role === "anggota") {
          navigate("/anggota-dashboard");
        } else {
          // fallback kalau role tidak dikenal
          navigate("/user-dashboard");
        }
      } else {
        alert(data.error || "Login gagal");
      }
    } catch (error) {
      console.error("Error saat login:", error);
      alert("Terjadi kesalahan. Coba lagi.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9fafb] px-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-[30px] shadow-lg text-center">
        <img src={heroImage} alt="Login illustration" className="w-40 mx-auto mb-6" />
        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div>
            <label className="text-sm text-gray-500 pl-2">NPM</label>
            <input
              type="text"
              placeholder="Masukkan NPM"
              value={npm}
              onChange={(e) => setNpm(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-gray-100 placeholder-gray-400 text-sm focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-500 pl-2">Password</label>
            <input
              type="password"
              placeholder="Masukkan Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-gray-100 placeholder-gray-400 text-sm focus:outline-none"
              required
            />
          </div>
          <div className="text-right text-xs text-gray-400 hover:underline cursor-pointer">
            Forgot Password?
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-md bg-pink-500 hover:bg-pink-600 text-white font-semibold transition"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-sm text-gray-500">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-pink-500 font-medium underline cursor-pointer"
          >
            Create
          </span>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
