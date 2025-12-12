"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation"; // import router

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter(); // inisialisasi router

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
        {/* Bagian Selamat Datang */}
        <h1
          style={{
            fontFamily: "'Roboto Slab', serif",
            fontSize: "32px",
            fontWeight: "700",
            color: "#4b3f3f",
            marginBottom: "8px",
          }}
        >
          Selamat Datang
        </h1>
        <p style={{ fontSize: "14px", color: "#7b6f6f", marginBottom: "30px" }}>
          Masuk atau buat akun untuk mengelola inventaris kos Anda.
        </p>

        {/* Form Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
          <div style={{ textAlign: "left" }}>
            <label
              htmlFor="email"
              style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#4b3f3f" }}
            >
              Email
            </label>
            <input
              type="email"
              id="email"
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
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label
              htmlFor="password"
              style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#4b3f3f" }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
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
            />
          </div>
        </div>

        {/* Tombol Masuk */}
        <button
          onClick={() => signIn("credentials", { email, password, callbackUrl: "/dashboard" })}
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
          }}
        >
          Masuk
        </button>

        {/* Separator */}
        <div style={{ display: "flex", alignItems: "center", margin: "20px 0" }}>
          <hr style={{ flex: 1, border: "0.5px solid #d1d5db" }} />
          <span style={{ margin: "0 10px", fontSize: "12px", color: "#7b6f6f" }}>
            ATAU LANJUTKAN DENGAN
          </span>
          <hr style={{ flex: 1, border: "0.5px solid #d1d5db" }} />
        </div>

        {/* Login dengan Google */}
        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: "pointer",
            backgroundColor: "#fffdf9",
            marginBottom: "15px",
          }}
        >
          <img src="/google-logo.png" alt="Google" style={{ width: "20px", height: "20px" }} />
          <span style={{ color: "#000000", fontWeight: "500" }}>Google</span>
        </button>

        {/* Register */}
        <p style={{ fontSize: "13px", color: "#7b6f6f" }}>
          Belum punya akun?{" "}
          <span
            onClick={() => router.push("/register")} // navigasi ke register
            style={{ color: "#a67c52", cursor: "pointer" }}
          >
            Daftar
          </span>
        </p>
      </div>
    </div>
  );
}
