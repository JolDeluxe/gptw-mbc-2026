import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "@/app/lib/prisma";

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = loginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { status: "error", message: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { username, password } = validation.data;

    const usuario = await prisma.user.findUnique({ where: { username } });
    if (!usuario) {
      return NextResponse.json(
        { status: "error", message: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    const ok = await bcrypt.compare(password, usuario.password);
    if (!ok) {
      return NextResponse.json(
        { status: "error", message: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        username: usuario.username,
        role: usuario.role,
        nombre: usuario.nombre,
        puesto: usuario.puesto,
      },
      process.env.JWT_SECRET || "super_secreto_clave_mbc_2026_cuadra",
      { expiresIn: "3650d" }
    );

    const res = NextResponse.json({
      status: "success",
      user: {
        id: usuario.id,
        nombre: usuario.nombre,
        puesto: usuario.puesto,
        role: usuario.role,
        username: usuario.username,
      },
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 3650,
    });

    return res;
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Error interno" },
      { status: 500 }
    );
  }
}
