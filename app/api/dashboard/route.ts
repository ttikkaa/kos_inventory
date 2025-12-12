import { NextResponse } from "next/server";

// Data sementara di memory (bisa diganti database nanti)
let furnitures: any[] = [
  { id: 1, name: "Meja 1", category: "Meja", room: "101", condition: "baik", quantity: 2 },
  { id: 2, name: "Kursi 1", category: "Kursi", room: "101", condition: "rusak ringan", quantity: 1 },
  { id: 3, name: "Lemari 1", category: "Lemari", room: "102", condition: "baik", quantity: 1 },
  { id: 4, name: "Kasur 1", category: "Kasur", room: "203", condition: "rusak berat", quantity: 1 },
  { id: 5, name: "Meja 2", category: "Meja", room: "202", condition: "perlu diganti", quantity: 2 },
];

// Fungsi hitung statistik
function getStats() {
  return {
    totalFurniture: furnitures.reduce((sum, f) => sum + f.quantity, 0),
    rusakRingan: furnitures.filter(f => f.condition === "rusak ringan").reduce((sum, f) => sum + f.quantity, 0),
    rusakBerat: furnitures.filter(f => f.condition === "rusak berat").reduce((sum, f) => sum + f.quantity, 0),
    perluDiganti: furnitures.filter(f => f.condition === "perlu diganti").reduce((sum, f) => sum + f.quantity, 0),
  };
}

// Fungsi hitung per kategori
function getCategoryData() {
  const categories = Array.from(new Set(furnitures.map(f => f.category)));
  return categories.map(cat => ({
    category: cat,
    total: furnitures.filter(f => f.category === cat).reduce((sum, f) => sum + f.quantity, 0),
  }));
}

// Fungsi hitung per kamar
function getRoomData() {
  const rooms = Array.from(new Set(furnitures.map(f => f.room)));
  return rooms.map(room => ({
    room,
    total: furnitures.filter(f => f.room === room).reduce((sum, f) => sum + f.quantity, 0),
  }));
}

export async function GET() {
  const stats = getStats();
  const categories = getCategoryData();
  const rooms = getRoomData();

  return NextResponse.json({ stats, categories, rooms });
}
