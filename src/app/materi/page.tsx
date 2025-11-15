'use client'

import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { useState, useEffect } from 'react'

export default function MateriPage() {
  const router = useRouter()

  // Contoh materi FE (tanpa backend)
  const [materials, setMaterials] = useState([
    {
      id: 1,
      title: "Pengenalan Wi-Fi",
      description: "Memahami konsep dasar Wi-Fi, gelombang radio, dan cara kerja transmisi data.",
      duration: 1,
    },
    {
      id: 2,
      title: "Keamanan Wi-Fi",
      description: "Risiko pada jaringan Wi-Fi serta tindakan keamanan dasar untuk melindungi jaringan.",
      duration: 1,
    },
    {
      id: 3,
      title: "Konfigurasi Access Point",
      description: "Langkah-langkah konfigurasi AP dasar untuk pemasangan Wi-Fi di lingkungan kecil.",
      duration: 3,
    }
  ])

  const [isLoading, setIsLoading] = useState(true)

  // Simulasi loading (biar UI tetap halus)
  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timeout)
  }, [])

  const handleStartMaterial = (materialId: number) => {
    router.push(`/materi/${materialId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
        
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8 mt-16 lg:mt-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Mulai Materi Pembelajaran
            </h1>
            <p className="text-gray-600">
              Pilih materi yang ingin dipelajari
            </p>
          </div>

          {isLoading ? (
            // Skeleton Loading
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card-glass p-6 animate-pulse">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                  <div className="h-20 bg-gray-300 rounded mb-4"></div>
                  <div className="h-8 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            // Daftar materi FE
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {materials.map((material) => (
                <div key={material.id} className="card-glass p-6">
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {material.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {material.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>Durasi: {material.duration} menit</span>
                  </div>

                  <button
                    onClick={() => handleStartMaterial(material.id)}
                    className="btn-primary w-full"
                  >
                    Mulai Belajar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
        
      <footer className="mt-auto py-6 text-center">
        <p className="text-gray-600 text-sm">© 2025 Aurylia | ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  )
}
