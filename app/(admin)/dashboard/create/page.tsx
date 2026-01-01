import { getProducts, deleteProduct } from "@/app/actions/product"
import Link from "next/link"
// Import Tipe Data agar tidak ada error "implicit any"
import { Product } from "@prisma/client"

export default async function DashboardPage() {
  const products = await getProducts()

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold opacity-90">Dashboard Produk</h1>
          <p className="opacity-60 mt-1">Kelola data perumahan anda disini.</p>
        </div>
        
        <Link 
          href="/dashboard/create" 
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 font-medium"
        >
          + Tambah Produk
        </Link>
      </div>

      {/* Tabel Container 
          Gunakan bg-[rgb(var(--card))] agar tabel terlihat seperti "Kartu" yang rapi.
      */}
      <div className="rounded-xl border overflow-hidden bg-[rgb(var(--card))] shadow-sm">
        <table className="w-full text-left">
          {/* Kita HAPUS class bg-gray-100 di <thead> 
             karena globals.css sudah otomatis memberikannya styling yang sesuai tema.
          */}
          <thead>
            <tr>
              <th className="p-4 font-semibold opacity-80">Nama Produk</th>
              <th className="p-4 font-semibold opacity-80">Harga</th>
              <th className="p-4 font-semibold opacity-80 text-right">Aksi</th>
            </tr>
          </thead>
          
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-8 text-center opacity-50 italic">
                  Belum ada data produk. Silakan tambah baru.
                </td>
              </tr>
            ) : (
              products.map((product: Product) => (
                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition">
                  <td className="p-4 font-medium">{product.name}</td>
                  <td className="p-4 opacity-80">
                    Rp {product.price.toLocaleString("id-ID")}
                  </td>
                  <td className="p-4 text-right">
                    <form action={deleteProduct.bind(null, product.id)}>
                      <button className="text-red-500 hover:text-red-700 hover:underline text-sm font-medium transition">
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