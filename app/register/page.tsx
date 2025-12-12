"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert("Lengkapi semua field!");
      return;
    }
    if (password !== confirmPassword) {
      alert("Password dan konfirmasi password tidak sama!");
      return;
    }

    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ fullName, email, password }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    alert(data.message);
    if (res.ok) router.push("/"); // redirect langsung ke halaman utama
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f0e1",
        fontFamily: "Inter, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          textAlign: "center",
          backgroundColor: "#fffdf9",
        }}
      >
        {/* Judul */}
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "700",
            color: "#4b3f3f",
            marginBottom: "8px",
          }}
        >
          Selamat Datang
        </h1>
        <p style={{ fontSize: "14px", color: "#7b6f6f", marginBottom: "30px" }}>
          Buat akun untuk mengelola inventaris kos Anda.
        </p>

        {/* Nama Lengkap */}
        <div style={{ textAlign: "left", marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#4b3f3f", marginBottom: "4px" }}>
            Nama Lengkap
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
          />
        </div>

        {/* Email */}
        <div style={{ textAlign: "left", marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#4b3f3f", marginBottom: "4px" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
          />
        </div>

        {/* Password */}
        <div style={{ textAlign: "left", marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#4b3f3f", marginBottom: "4px" }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
          />
        </div>

        {/* Konfirmasi Password */}
        <div style={{ textAlign: "left", marginBottom: "24px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "500", color: "#4b3f3f", marginBottom: "4px" }}>
            Konfirmasi Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
          />
        </div>

        {/* Tombol Buat Akun */}
        <button
          onClick={handleRegister}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            backgroundColor: "#a67c52",
            color: "white",
            fontWeight: "600",
            fontSize: "16px",
            border: "none",
            cursor: "pointer",
            marginBottom: "20px",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#8c6239")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#a67c52")}
        >
          Buat Akun
        </button>

        {/* Footer */}
        <p style={{ fontSize: "12px", color: "#888888", textAlign: "center" }}>
          © 2025 Kosinventory. All rights reserved.
        </p>
      </div>
    </div>
  );
}
