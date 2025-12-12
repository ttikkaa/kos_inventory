"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Furniture = {
  id: number;
  name: string;
  category: string;
  room: string;
  price: number;
  purchaseDate: string;
  condition: string;
};

export default function RoomDetail() {
  const params = useParams();
  const roomId = params.roomId;

  const [furnitures, setFurnitures] = useState<Furniture[]>([]);
  const [roomInfo, setRoomInfo] = useState({ number: roomId, occupant: "Andi" });

  const [editItemId, setEditItemId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<{ price: number; purchaseDate: string; condition: string }>({ price: 0, purchaseDate: "", condition: "" });

  const [editRoomMode, setEditRoomMode] = useState(false);
  const [roomEditForm, setRoomEditForm] = useState({ occupant: roomInfo.occupant });

  useEffect(() => {
    const allFurnitures: Furniture[] = [
      { id: 1, category: "Meja", name: "Meja Belajar Kayu Jati", room: "101", price: 750000, purchaseDate: "2022-01-15", condition: "baik" },
      { id: 2, category: "Kursi", name: "Kursi Putar Ergonomis", room: "101", price: 500000, purchaseDate: "2022-02-10", condition: "rusak ringan" },
      { id: 3, category: "Lemari", name: "Lemari Pakaian 2 Pintu", room: "101", price: 1200000, purchaseDate: "2021-12-05", condition: "perlu diganti" },
      { id: 4, category: "Rak", name: "Rak Sepatu 4 Tingkat", room: "101", price: 150000, purchaseDate: "2022-03-19", condition: "baik" },
    ];

    setFurnitures(allFurnitures.filter(f => f.room === roomId));
  }, [roomId]);

  const changeCondition = (id: number) => {
    const newCondition = prompt("Masukkan kondisi baru (baik, rusak ringan, rusak berat, perlu diganti):");
    if (newCondition) {
      setFurnitures(furnitures.map(f => f.id === id ? { ...f, condition: newCondition } : f));
    }
  };

  const startEdit = (f: Furniture) => {
    setEditItemId(f.id);
    setEditForm({ price: f.price, purchaseDate: f.purchaseDate, condition: f.condition });
  };

  const saveEdit = (id: number) => {
    setFurnitures(furnitures.map(f => f.id === id ? { ...f, price: editForm.price, purchaseDate: editForm.purchaseDate, condition: editForm.condition } : f));
    setEditItemId(null);
  };

  const saveRoomInfo = () => {
    setRoomInfo({ ...roomInfo, occupant: roomEditForm.occupant });
    setEditRoomMode(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F1E6] font-sans p-8">
      <header className="max-w-4xl mx-auto mb-8 flex justify-between items-center">
        <h1 className="text-4xl font-bold text-[#3C2F28]">Detail Kamar {roomId}</h1>
        <button
          onClick={() => setEditRoomMode(!editRoomMode)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition text-sm"
        >
          {editRoomMode ? "Batal" : "Edit Informasi Kamar"}
        </button>
      </header>

      <section className="max-w-4xl mx-auto bg-[#FFFDF7] p-6 rounded-xl shadow-sm mb-8">
        <h2 className="text-2xl font-semibold text-[#3C2F28] mb-4">Informasi Kamar</h2>
        <hr className="border-[#E8DACA] mb-4" />
        <p className="text-[#8B7B6B] mb-2">Nomor Kamar: {roomInfo.number}</p>
        {editRoomMode ? (
          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
            <input
              type="text"
              value={roomEditForm.occupant}
              onChange={e => setRoomEditForm({ occupant: e.target.value })}
              className="border px-2 py-1 rounded mb-2 sm:mb-0"
            />
            <button
              onClick={saveRoomInfo}
              className="bg-amber-500 text-white px-4 py-1 rounded hover:bg-amber-600 transition text-sm"
            >
              Simpan
            </button>
          </div>
        ) : (
          <p className="text-[#8B7B6B]">Penghuni: {roomInfo.occupant}</p>
        )}
      </section>

      <section className="max-w-4xl mx-auto mb-8">
        <h2 className="text-2xl font-semibold text-[#3C2F28] mb-4">Furnitur di Kamar Ini</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {furnitures.map(f => (
            <div key={f.id} className="bg-[#FFFDF7] p-4 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-sm font-medium text-[#9C7C5B]">{f.category}</h3>
              <p className="text-[#3C2F28] font-semibold">{f.name}</p>
              <p className="text-[#8B7B6B] text-sm">Di Kamar: {f.room}</p>

              {editItemId === f.id ? (
                <div className="mt-2">
                  <input
                    type="number"
                    value={editForm.price}
                    onChange={e => setEditForm({ ...editForm, price: parseFloat(e.target.value) })}
                    className="border px-2 py-1 rounded w-full mb-1"
                  />
                  <input
                    type="date"
                    value={editForm.purchaseDate}
                    onChange={e => setEditForm({ ...editForm, purchaseDate: e.target.value })}
                    className="border px-2 py-1 rounded w-full mb-1"
                  />
                  <select
                    value={editForm.condition}
                    onChange={e => setEditForm({ ...editForm, condition: e.target.value })}
                    className="border px-2 py-1 rounded w-full mb-1"
                  >
                    <option value="baik">Baik</option>
                    <option value="rusak ringan">Rusak Ringan</option>
                    <option value="rusak berat">Rusak Berat</option>
                    <option value="perlu diganti">Perlu Diganti</option>
                  </select>
                  <button
                    onClick={() => saveEdit(f.id)}
                    className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 transition w-full"
                  >
                    Simpan
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-[#3C2F28] font-bold">Rp {f.price.toLocaleString()}</p>
                  <p className="text-[#8B7B6B] text-sm">Dibeli: {new Date(f.purchaseDate).toLocaleDateString()}</p>
                  <p className="text-[#8B7B6B] text-sm">Kondisi: {f.condition}</p>
                  <div className="mt-2 flex gap-2">
                    <button 
                      onClick={() => changeCondition(f.id)} 
                      className="border border-[#A4B08F] text-[#A4B08F] px-3 py-1 rounded-full hover:bg-[#A4B08F] hover:text-white transition text-sm"
                    >
                      Ubah Kondisi
                    </button>
                    <button
                      onClick={() => startEdit(f)}
                      className="border border-[#9C7C5B] text-[#9C7C5B] px-3 py-1 rounded-full hover:bg-[#9C7C5B] hover:text-white transition text-sm"
                    >
                      Edit Spesifikasi
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
