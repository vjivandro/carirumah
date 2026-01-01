'use server'

import { redirect } from "next/navigation"

export async function login(formData: FormData) {
  // 1. Ambil data dari form
  const username = formData.get("username")
  const password = formData.get("password")

  // 2. Validasi Sederhana (Nanti kita ganti pakai Database)
  if (username === "admin" && password === "admin123") {
    // Jika sukses, lempar ke dashboard
    // Nanti disini kita set Cookies/Session
    redirect("/dashboard")
  } else {
    // Jika gagal (sementara kita return log dulu)
    console.log("Login Gagal: Username/Password salah")
    // Nanti kita handle error message di UI
  }
}