'use client'

import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push('/pendahuluan') // langsung ke halaman materi
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card-glass max-w-md w-full p-8 text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl text-white font-bold">📚</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Manajemen Pembelajaran
          </h1>
        
        </div>
        
        <div className="space-y-4">
          <button
            onClick={handleGetStarted}
            className="btn-primary w-full"
          >
            Mulai Pembelajaran
          </button>

        </div>
        
        <footer className="mt-8 text-sm text-gray-400">
          © 2025 Aurylia | ALL RIGHTS RESERVED
        </footer>
      </div>
    </div>
  )
}
