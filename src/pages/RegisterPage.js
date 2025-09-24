import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/1.png"; // sama kayak di Login

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    npm: "",
    nama: "",
    password: "",
    role: "anggota",
  });
  const [err, setErr] = useState("");

  const handleChange = (e) => {
    setErr("");
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.npm || !form.nama || !form.password) {
      setErr("Semua field wajib diisi.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registrasi berhasil! Silakan login.");
        navigate("/login");
      } else {
        setErr(data.error || "Registrasi gagal.");
      }
    } catch (error) {
      console.error("Error saat register:", error);
      setErr("Terjadi kesalahan. Coba lagi.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9fafb] px-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-[30px] shadow-lg text-center">
        {/* Image biar sama kayak login */}
        <img
          src={heroImage}
          alt="Register illustration"
          className="w-40 mx-auto mb-6"
        />

        {/* Error */}
        {err && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2 text-left">
            {err}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4 text-left">
          <div>
            <label className="text-sm text-gray-500 pl-2">NPM</label>
            <input
              type="text"
              name="npm"
              placeholder="Masukkan NPM"
              value={form.npm}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md bg-gray-100 placeholder-gray-400 text-sm focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 pl-2">Nama</label>
            <input
              type="text"
              name="nama"
              placeholder="Masukkan Nama"
              value={form.nama}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md bg-gray-100 placeholder-gray-400 text-sm focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 pl-2">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Masukkan Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md bg-gray-100 placeholder-gray-400 text-sm focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-500 pl-2">Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md bg-gray-100 text-sm focus:outline-none"
            >
              <option value="anggota">Anggota</option>
              <option value="pelatih">Pelatih</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-pink-500 hover:bg-pink-600 text-white font-semibold transition"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-500">
          Sudah punya akun?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-pink-500 font-medium underline cursor-pointer"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
