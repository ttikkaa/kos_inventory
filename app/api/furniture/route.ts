import { NextResponse } from "next/server";

// Data sementara di memory (bisa diganti ke database nanti)
let furnitures: any[] = [
  { id: 1, name: "Meja 1", category: "Meja", room: "101", condition: "baik", quantity: 2 },
  { id: 2, name: "Kursi 1", category: "Kursi", room: "101", condition: "rusak ringan", quantity: 1 },
  { id: 3, name: "Lemari 1", category: "Lemari", room: "102", condition: "baik", quantity: 1 },
];

// GET semua furniture
export async function GET() {
  return NextResponse.json(furnitures);
}

// POST tambah furniture baru
export async function POST(req: Request) {
  const data = await req.json();
  const newItem = { id: furnitures.length + 1, ...data };
  furnitures.push(newItem);
  return NextResponse.json(newItem);
}

// PUT update furniture (opsional)
export async function PUT(req: Request) {
  const { id, ...rest } = await req.json();
  const index = furnitures.findIndex(f => f.id === id);
  if (index !== -1) {
    furnitures[index] = { ...furnitures[index], ...rest };
    return NextResponse.json(furnitures[index]);
  }
  return NextResponse.json({ error: "Furniture not found" }, { status: 404 });
}

// DELETE furniture (opsional)
export async function DELETE(req: Request) {
  const { id } = await req.json();
  furnitures = furnitures.filter(f => f.id !== id);
  return NextResponse.json({ success: true });
}
