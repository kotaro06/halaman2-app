import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Contoh data statis - ganti dengan koneksi database sebenarnya
    const totalCount = 42
    
    return NextResponse.json(
      { total: totalCount },
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  } catch {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}