import { getProducts } from "@/app/actions/product"; 
import Link from "next/link";
import { Product } from "@prisma/client";

export default async function GuestPage() {
  // Fetch data langsung di server (Cepat & SEO Friendly)
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar Sederhana */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">CariRumah 🏠</div>
          <Link
            href="/auth"
            className="text-sm font-medium text-gray-500 hover:text-blue-600 transition"
          >
            Login Admin
          </Link>
        </div>
      </nav>

      {/* Konten Katalog */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Rekomendasi Hunian</h1>
          <p className="text-gray-600 mt-2">Temukan rumah impianmu dengan harga terbaik.</p>
        </div>

        {/* Grid Produk */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg border border-dashed">
            <p className="text-gray-500">Belum ada listing rumah saat ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product: Product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300 border border-gray-100">
                {/* Placeholder Gambar (Karena kita belum main upload gambar) */}
                <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                  🏠 No Image
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-blue-600 font-bold text-xl mb-4">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {product.description}
                  </p>
                  
                  <button className="w-full block text-center bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium">
                    Hubungi Penjual (WhatsApp)
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}