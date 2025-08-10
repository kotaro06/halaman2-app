import React from 'react'

interface Penjualan {
  id: number
  produk: string
  jumlah: number
  tanggal: string
  total: number
}

export default function PenjualanPage() {
  const penjualanList: Penjualan[] = [
    { id: 1, produk: 'Laptop', jumlah: 2, tanggal: '2023-05-01', total: 24000000 },
    { id: 2, produk: 'Smartphone', jumlah: 5, tanggal: '2023-05-02', total: 40000000 },
    { id: 3, produk: 'Tablet', jumlah: 3, tanggal: '2023-05-03', total: 15000000 },
    { id: 4, produk: 'Headphone', jumlah: 10, tanggal: '2023-05-04', total: 15000000 },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Daftar Penjualan</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Produk</th>
              <th className="py-3 px-4 text-left">Jumlah</th>
              <th className="py-3 px-4 text-left">Tanggal</th>
              <th className="py-3 px-4 text-left">Total</th>
            </tr>
          </thead>
          <tbody>
            {penjualanList.map((penjualan) => (
              <tr key={penjualan.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{penjualan.id}</td>
                <td className="py-3 px-4">{penjualan.produk}</td>
                <td className="py-3 px-4">{penjualan.jumlah}</td>
                <td className="py-3 px-4">{penjualan.tanggal}</td>
                <td className="py-3 px-4">Rp {penjualan.total.toLocaleString('id-ID')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}