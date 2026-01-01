import { getProducts, deleteProduct } from "@/app/actions/product"
import Link from "next/link"
import { Product } from "@prisma/client" // Import tipe data agar aman

export default async function DashboardPage() {
  const products = await getProducts()

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold opacity-90">Dashboard Admin</h1>
          <p className="opacity-60 text-sm">Kelola daftar properti anda.</p>
        </div>
        
        <Link 
          href="/dashboard/create" 
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition font-medium shadow-lg shadow-blue-500/20">
          + Tambah Produk
        </Link>
      </div>

      {/* CONTAINER TABEL:
          Gunakan bg-[rgb(var(--card))] agar warnanya otomatis mengikuti tema (Putih/Biru Gelap).
      */}
      <div className="rounded-xl border overflow-hidden bg-[rgb(var(--card))] shadow-sm">
        <table className="w-full text-left">
          
          {/* BAGIAN HEADER (THEAD):
             HAPUS 'className="bg-gray-100"'.
             Biarkan kosong, karena globals.css otomatis akan memberikan 
             warna background yang pas (Slate-200 di Light, Slate-800 di Dark).
          */}
          <thead>
            <tr>
              <th className="p-4 font-semibold opacity-80">Nama Produk</th>
              <th className="p-4 font-semibold opacity-80">Harga</th>
              <th className="p-4 font-semibold opacity-80">Aksi</th>
            </tr>
          </thead>
          
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-8 text-center opacity-50 italic">
                  Belum ada data produk.
                </td>
              </tr>
            ) : (
              products.map((product: Product) => (
                <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="p-4 font-medium">{product.name}</td>
                  <td className="p-4 opacity-80">Rp {product.price.toLocaleString("id-ID")}</td>
                  <td className="p-4">
                    <form action={deleteProduct.bind(null, product.id)}>
                      <button className="text-red-500 hover:text-red-600 hover:underline text-sm font-medium transition">
                        Hapus
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}