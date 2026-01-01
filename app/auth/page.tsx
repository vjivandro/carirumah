import { login } from "@/app/actions/auth";
import Link from "next/link";
// Pastikan ThemeToggle sudah ada, jika belum hapus baris ini
import { ThemeToggle } from "@/app/components/ThemeToggle"; 

export default function LoginPage() {
  return (
    // HAPUS class bg-gray-50 dark:bg-slate-950
    // Kita biarkan Global CSS yang mengatur background body
    <div className="min-h-screen flex items-center justify-center p-4 relative transition-colors duration-300">
      
      {/* Tombol Ganti Tema (Opsional) */}
      <div className="absolute top-5 right-5">
        <ThemeToggle />
      </div>

      {/* CARD CONTAINER:
          Ganti class manual 'bg-white dark:bg-slate-900' 
          Menjadi 'bg-[rgb(var(--card))]' agar ikut tema global.
      */}
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl border bg-[rgb(var(--card))]">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Admin Panel 🔐
          </h1>
          <p className="text-sm opacity-60">
            Silakan login untuk mengelola properti.
          </p>
        </div>

        {/* Form Login */}
        <form action={login} className="space-y-6">
          
          {/* Input Username */}
          <div>
            <label className="block text-sm font-medium mb-2 opacity-80">
              Username
            </label>
            {/* HAPUS SEMUA CLASS WARNA! 
               Cukup atur layout (w-full). Warna sudah diatur Global CSS.
            */}
            <input
              type="text"
              name="username"
              placeholder="Masukkan username (admin)"
              required
              className="w-full"
            />
          </div>

          {/* Input Password */}
          <div>
            <label className="block text-sm font-medium mb-2 opacity-80">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              required
              className="w-full"
            />
          </div>

          {/* Tombol Login */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-lg"
          >
            Masuk Sekarang
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center pt-6 border-t opacity-70">
          <Link 
            href="/" 
            className="text-sm font-medium hover:text-blue-600 transition"
          >
            &larr; Kembali ke Katalog Tamu
          </Link>
        </div>

      </div>
    </div>
  );
}