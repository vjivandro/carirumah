import Link from "next/link";
import React from "next";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* --- SIDEBAR --- 
          Kita gunakan bg-[rgb(var(--card))] agar warnanya mengikuti tema.
          Tambahkan border-r agar ada garis pemisah yang rapi.
      */}
      <aside className="w-64 flex flex-col border-r bg-[rgb(var(--card))]">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold opacity-90">Admin Panel 🔒</h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {/* Menu Item */}
          <Link 
            href="/dashboard" 
            className="block px-4 py-2 rounded-lg transition opacity-70 hover:opacity-100 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            📦 List Produk
          </Link>
          
          <Link 
            href="/dashboard/create" 
            className="block px-4 py-2 rounded-lg transition opacity-70 hover:opacity-100 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            ➕ Tambah Produk
          </Link>
        </nav>

        <div className="p-4 border-t">
          <Link 
            href="/" 
            className="block px-4 py-2 text-sm opacity-50 hover:opacity-100 transition"
          >
            ← Kembali ke Website
          </Link>
        </div>
      </aside>

      {/* --- KONTEN UTAMA --- 
          Tidak perlu bg-color manual, karena 'body' di globals.css sudah mengaturnya.
      */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}