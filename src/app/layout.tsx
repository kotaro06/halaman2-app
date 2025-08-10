'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import './globals.css'
import { 
  FiHome, 
  FiPieChart, 
  FiShoppingBag, 
  FiDollarSign, 
  FiSettings,
  FiChevronLeft,
  FiMenu,
  FiMove
} from 'react-icons/fi'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarState, setSidebarState] = useState<'expanded' | 'collapsed' | 'hidden'>('expanded')
  const [position, setPosition] = useState({ x: 0, y: 1100 }) // Nilai default
  const [isMounted, setIsMounted] = useState(false) // State untuk mengecek mount
  const [isDragging, setIsDragging] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const dragStartPos = useRef({ x: 0, y: 0 })

  // Inisialisasi position dari localStorage setelah mount
  useEffect(() => {
    setIsMounted(true)
    const saved = localStorage.getItem('toggle-position')
    if (saved) {
      setPosition(JSON.parse(saved))
    }
  }, [])

  // Handle toggle sidebar
  const toggleSidebar = () => {
    setSidebarState(prev => {
      if (prev === 'expanded') return 'collapsed'
      if (prev === 'collapsed') return 'hidden'
      return 'expanded'
    })
  }

  // Stabilkan fungsi dengan useCallback
  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!toggleRef.current) return
    
    const newX = Math.max(0, Math.min(
      e.clientX - dragStartPos.current.x, 
      window.innerWidth - toggleRef.current.offsetWidth
    ))
    const newY = Math.max(0, Math.min(
      e.clientY - dragStartPos.current.y, 
      window.innerHeight - toggleRef.current.offsetHeight
    ))
    
    setPosition({
      x: newX,
      y: newY
    })
    localStorage.setItem('toggle-position', JSON.stringify({ x: newX, y: newY }))
  }, [])

  // Drag and drop handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return // Only left mouse button
    
    e.preventDefault()
    
    dragStartPos.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    }
    
    setIsDragging(true)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0]
    dragStartPos.current = {
      x: touch.clientX - position.x,
      y: touch.clientY - position.y
    }
    setIsDragging(true)
  }

  // Efek untuk menangani event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleMouseMove as EventListener)
      document.addEventListener('touchend', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('touchmove', handleMouseMove as EventListener)
      document.removeEventListener('touchend', handleMouseUp)
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  // Jika belum mounted, render minimal (optional)
  if (!isMounted) {
    return (
      <html lang="en">
        <body className="flex">
          <div className="flex-1 h-screen overflow-y-auto">
            {children}
          </div>
        </body>
      </html>
    )
  }

  return (
    <html lang="en">
      <body className="flex">
        {/* Draggable Toggle Button */}
        <button 
          ref={toggleRef}
          onClick={toggleSidebar}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          style={{
            position: 'fixed',
            left: `${position.x}px`,
            top: `${position.y}px`,
            cursor: isDragging ? 'grabbing' : 'grab',
            zIndex: 1000,
            transform: isDragging ? 'scale(1.1)' : 'none',
            touchAction: 'none'
          }}
          className="w-19 h-19 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl hover:bg-blue-700 transition-all duration-200"
        >
          {sidebarState === 'expanded' ? (
            <FiChevronLeft className="text-xl" />
          ) : sidebarState === 'collapsed' ? (
            <FiChevronLeft className="text-xl rotate-180" />
          ) : (
            <FiMenu className="text-xl" />
          )}
          <FiMove className="absolute bottom-1 right-1 text-xs opacity-70" />
        </button>

        {/* Sidebar */}
        <div className={`fixed top-0 left-0 h-screen bg-blue-800 text-white flex flex-col 
          ${sidebarState === 'expanded' ? 'w-64' : 
            sidebarState === 'collapsed' ? 'w-16' : 'w-0'} 
          transition-all duration-300 z-40 overflow-hidden`}>
          
          {/* Sidebar Header */}
          <div className="p-4 border-b border-blue-700 h-16 flex items-center">
            {sidebarState === 'expanded' && <h1 className="text-xl font-bold">MyApp</h1>}
          </div>
          
          {/* Navigation Menu */}
          <nav className="flex-1 p-2 overflow-y-auto">
            <ul className="space-y-1">
              <li>
                <Link href="/" className="flex items-center p-3 rounded hover:bg-blue-700 transition">
                  <FiHome className="text-lg min-w-[24px]" />
                  {sidebarState === 'expanded' && <span className="ml-3 whitespace-nowrap">Home</span>}
                </Link>
              </li>              
              <li>
                <Link href="/produk" className="flex items-center p-3 rounded hover:bg-blue-700 transition">
                  <FiShoppingBag className="text-lg min-w-[24px]" />
                  {sidebarState === 'expanded' && <span className="ml-3 whitespace-nowrap">Produk</span>}
                </Link>
              </li>
              <li>
                <Link href="/penjualan" className="flex items-center p-3 rounded hover:bg-blue-700 transition">
                  <FiDollarSign className="text-lg min-w-[24px]" />
                  {sidebarState === 'expanded' && <span className="ml-3 whitespace-nowrap">Penjualan</span>}
                </Link>
              </li>
              <li>
                <Link href="/pembeli" className="flex items-center p-3 rounded hover:bg-blue-700 transition">
                  <FiPieChart className="text-lg min-w-[24px]" />
                  {sidebarState === 'expanded' && <span className="ml-3 whitespace-nowrap">Pembeli</span>}
                </Link>
              </li>
              <li>
                <Link href="/settings" className="flex items-center p-3 rounded hover:bg-blue-700 transition">
                  <FiSettings className="text-lg min-w-[24px]" />
                  {sidebarState === 'expanded' && <span className="ml-3 whitespace-nowrap">Settings</span>}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className={`flex-1 h-screen overflow-y-auto transition-all duration-300
          ${sidebarState === 'expanded' ? 'ml-64' : 
            sidebarState === 'collapsed' ? 'ml-16' : 'ml-0'}`}>
          {children}
        </div>
      </body>
    </html>
  )
}