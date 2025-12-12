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

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute("INSERT INTO users (email, password) VALUES (?, ?)", [email, hashedPassword]);
    await connection.end();

    return NextResponse.json({ message: "Akun berhasil dibuat." }, { status: 200 });
  } catch (err: any) {
    if (err.code === "ER_DUP_ENTRY") {
      return NextResponse.json({ message: "Email sudah terdaftar." }, { status: 400 });
    }
    return NextResponse.json({ message: "Terjadi kesalahan." }, { status: 500 });
  }
}
