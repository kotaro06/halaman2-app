"use client";

import React, { useState, useEffect } from 'react';
import { countJenisProducts } from './lib/api';

function ProductCountDisplay() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDatajenisProduk = async () => {
      try {
        const productCount = await countJenisProducts();
        setCount(productCount);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchDatajenisProduk();
  }, []);

  if (loading) {
    return <div>Loading product count...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-4">Produk</h1> 
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md relative pb-12">
            <h3 className="text-lg font-semibold mb-2">Total Jenis Produk</h3>
            <p className="text-3xl font-bold text-blue-600">{count}</p>  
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
  );
}

export default ProductCountDisplay;