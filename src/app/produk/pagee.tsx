import Link from 'next/link'
import React from 'react'


interface Produk {
  id: number
  nama: string
  harga: number
  stok: number
}

export default function ProdukPage() {

  const produkList: Produk[] = [
    { id: 1, nama: 'Laptop', harga: 12000000, stok: 15 },
    { id: 2, nama: 'Smartphone', harga: 8000000, stok: 30 },
    { id: 3, nama: 'Tablet', harga: 5000000, stok: 20 },
    { id: 4, nama: 'Headphone', harga: 1500000, stok: 50 },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-4">Produk</h1> 
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md relative pb-12">
            <h3 className="text-lg font-semibold mb-2">Total Jenis Produk</h3>
            <p className="text-3xl font-bold text-blue-600">1,234</p>  
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <a 
                href="/produk/jenis-produk" 
                className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                title="Tambah Jenis Produk"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </a>

              <a 
                href="/produk/jenis-produk" 
                className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                title="Cari Jenis Produk"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Item Produk</h3>
            <p className="text-3xl font-bold text-green-600">56</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Supplier</h3>
            <p className="text-3xl font-bold text-purple-600">89</p>
          </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Kulaan Setahun</h3>
            <p className="text-3xl font-bold text-amber-600">89</p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-6">Daftar Produk</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Nama Produk</th>
              <th className="py-3 px-4 text-left">Harga</th>
              <th className="py-3 px-4 text-left">Stok</th>
            </tr>
          </thead>
          <tbody>
            {produkList.map((produk) => (
              <tr key={produk.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{produk.id}</td>
                <td className="py-3 px-4">{produk.nama}</td>
                <td className="py-3 px-4">Rp {produk.harga.toLocaleString('id-ID')}</td>
                <td className="py-3 px-4">{produk.stok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Link href="/produk/jenis-produk" className="flex items-center p-3 rounded hover:bg-blue-700 transition">
        <span className="ml-3 whitespace-nowrap">Jenis Produk</span>
      </Link>
    </div>
  )
}