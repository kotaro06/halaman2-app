import React from 'react'

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Selamat Datang di Aplikasi</h1>
      <p className="mb-6">Gunakan tombol di pojok kiri atas untuk mengubah tampilan sidebar.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Expanded</h2>
          <p>Sidebar menampilkan ikon dan teks</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Collapsed</h2>
          <p>Sidebar hanya menampilkan ikon</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Hidden</h2>
          <p>Sidebar disembunyikan</p>
        </div>
      </div>
    </div>
  )
}