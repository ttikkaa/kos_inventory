import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";
import bcrypt from "bcrypt";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "kos_inventory",
};

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ message: "Email dan password wajib diisi." }, { status: 400 });
  }

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM users WHERE email = ?", [email]);
    await connection.end();

    const user: any = (rows as any)[0];

    if (!user) {
      return NextResponse.json({ message: "Email tidak ditemukan." }, { status: 400 });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return NextResponse.json({ message: "Password salah." }, { status: 400 });
    }

    return NextResponse.json({ message: "Login berhasil!" }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Terjadi kesalahan." }, { status: 500 });
  }
}
