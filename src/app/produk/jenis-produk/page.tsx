"use client";

import React, { useState, useEffect } from "react";
import JenisProductForm from "../components/JenisProductForm";
import JenisProductTable from "../components/JenisProductTable";
import { jenis_Product } from "../types/jenisProduct";
import { fetchJenisProducts } from "../lib/api";

export default function JenisProductPage() {
  const [jenisProducts, setjenisProducts] = useState<jenis_Product[]>([])
  const [loading, setLoading] = useState(true)
  const [editingProduct, setEditingProduct] = useState<jenis_Product | undefined>(undefined)

  const loadData = async () => {
    setLoading(true)
    const data = await fetchJenisProducts()
    setjenisProducts(data)
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manajemen Jenis Produk</h1>
      </div>
      
      <JenisProductForm
        editingProduct={editingProduct}
        onSuccess={loadData}
        onFinishEdit={() => setEditingProduct(undefined)}
      />
      
      {loading ? (
        <p className="mt-4">Memuat data...</p>
      ) : (
        <div className="mt-6">
          <JenisProductTable
            productsJenis={jenisProducts}
            onEdit={setEditingProduct}
            onDeleted={loadData}
          />
        </div>
      )}
    </div>
  );
}