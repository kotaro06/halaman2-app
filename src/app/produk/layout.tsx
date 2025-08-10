import type { Metadata } from 'next'
import '../globals.css'


export const metadata: Metadata = {
  title: 'Aplikasi Next.js 15',
  description: 'Belajar Next.js 15 dengan TypeScript dan Tailwind CSS',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className=" p-6">
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      {children}
    </div>
  )
}