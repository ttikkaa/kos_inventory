"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Title,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Title);

type Stat = { label: string; value: number };
type Category = { category: string; total: number };
type Room = { room: string; total: number; occupant?: string };

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<Stat[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    room: "",
    condition: "",
    quantity: "",
    price: "",
    purchaseDate: "",
  });

  const [newRoom, setNewRoom] = useState(""); // Nama kamar baru
  const [newOccupant, setNewOccupant] = useState(""); // Penghuni baru

  useEffect(() => {
    if (status === "authenticated") fetchData();
    if (status === "unauthenticated") router.push("/login");
  }, [status]);

  async function fetchData() {
    const res = await fetch("/api/dashboard");
    const data = await res.json();

    setStats([
      { label: "Total Furniture", value: data.stats.totalFurniture },
      { label: "Barang Rusak Ringan", value: data.stats.rusakRingan },
      { label: "Barang Rusak Berat", value: data.stats.rusakBerat },
      { label: "Perlu Diganti", value: data.stats.perluDiganti },
    ]);

    setCategories(data.categories);
    setRooms(data.rooms);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/furniture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        quantity: parseFloat(form.quantity),
        price: parseFloat(form.price),
      }),
    });
    setForm({ name: "", category: "", room: "", condition: "", quantity: "", price: "", purchaseDate: "" });
    fetchData();
  }

  // Tambah kamar baru + penghuni
  const addRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoom) return;
    await fetch("/api/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ room: newRoom, occupant: newOccupant }),
    });
    setNewRoom("");
    setNewOccupant("");
    fetchData();
  };

  // Hapus kamar
  const deleteRoom = async (room: string) => {
    if (confirm(`Yakin ingin menghapus kamar ${room}?`)) {
      await fetch(`/api/rooms/${room}`, { method: "DELETE" });
      fetchData();
    }
  };

  const chartData = {
    labels: categories.map(c => c.category),
    datasets: [
      {
        label: "Jumlah Barang",
        data: categories.map(c => c.total),
        backgroundColor: "#c9a66b",
      },
    ],
  };

  return (
    <div className="p-6 bg-[#f5f0e6] min-h-screen font-sans">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700 transition"
        >
          Logout
        </button>
      </header>

      {/* Form tambah kamar baru + penghuni */}
      <form
        onSubmit={addRoom}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 sm:grid-cols-4 gap-4"
      >
        <input
          type="text"
          placeholder="Nama Kamar Baru"
          className="border p-2 rounded placeholder-gray-700"
          value={newRoom}
          onChange={(e) => setNewRoom(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Nama Penghuni"
          className="border p-2 rounded placeholder-gray-700"
          value={newOccupant}
          onChange={(e) => setNewOccupant(e.target.value)}
        />
        <button className="bg-amber-400 text-white px-4 py-2 rounded hover:bg-amber-500 transition col-span-full sm:col-auto">
          Tambah Kamar
        </button>
      </form>

      {/* Form tambah barang */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 sm:grid-cols-7 gap-4"
      >
        <input
          type="text"
          placeholder="Nama Barang"
          className="border p-2 rounded placeholder-gray-700"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Kategori"
          className="border p-2 rounded placeholder-gray-700"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Kamar"
          className="border p-2 rounded placeholder-gray-700"
          value={form.room}
          onChange={e => setForm({ ...form, room: e.target.value })}
          required
        />
        <select
          className="border p-2 rounded text-gray-700"
          value={form.condition}
          onChange={e => setForm({ ...form, condition: e.target.value })}
          required
        >
          <option value="" disabled hidden>Kondisi</option>
          <option value="baik">Baik</option>
          <option value="rusak ringan">Rusak Ringan</option>
          <option value="rusak berat">Rusak Berat</option>
          <option value="perlu diganti">Perlu Diganti</option>
        </select>
        <input
          type="number"
          step="0.1"
          placeholder="Jumlah"
          className="border p-2 rounded placeholder-gray-700"
          value={form.quantity}
          onChange={e => setForm({ ...form, quantity: e.target.value })}
          required
        />
        <input
          type="number"
          step="1000"
          placeholder="Harga"
          className="border p-2 rounded placeholder-gray-700"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="date"
          placeholder="Dibeli"
          className="border p-2 rounded placeholder-gray-700"
          value={form.purchaseDate}
          onChange={e => setForm({ ...form, purchaseDate: e.target.value })}
          required
        />
        <button className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 col-span-full sm:col-auto transition">
          Tambah Barang
        </button>
      </form>

      {/* Grid Kartu Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-[#fdf7ec] p-4 rounded shadow hover:shadow-lg transition"
          >
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-2xl font-extrabold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Grafik & Daftar Kamar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grafik Barang per Kategori */}
        <div className="bg-[#fdf7ec] p-4 rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Barang per Kategori</h2>
          <Bar
            data={chartData}
            options={{ responsive: true, plugins: { legend: { display: false } } }}
          />
        </div>

        {/* Daftar Barang per Kamar */}
        <div className="bg-[#fdf7ec] p-4 rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Barang per Kamar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.map((r, idx) => (
              <div
                key={idx}
                className="bg-[#fdf7ec] p-4 rounded shadow hover:shadow-lg transition text-center relative"
              >
                <p className="text-2xl font-bold text-gray-800">{r.room}</p>
                <p className="text-gray-600 text-sm">Kamar {r.room}</p>
                {r.occupant && <p className="text-gray-500 text-xs">Penghuni: {r.occupant}</p>}
                <p className="text-gray-500 text-xs">Total {r.total} barang</p>

                {/* Tombol hapus kamar */}
                <button
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-xs"
                  onClick={() => deleteRoom(r.room)}
                >
                  Hapus
                </button>

                {/* Tombol lihat detail */}
                <button
                  className="mt-2 bg-amber-400 text-white px-3 py-1 rounded hover:bg-amber-500 transition text-sm"
                  onClick={() => router.push(`/room/${r.room}`)}
                >
                  Lihat Detail
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
