'use client'

import Navbar from '@/components/Navbar'
import { useRouter } from 'next/navigation'

export default function KriteriaPenilaianPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      <main className="container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
            Kriteria Penilaian
          </h1>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Berikut adalah rubrik penilaian yang digunakan dalam pembelajaran ini.
          </p>

          {/* Card */}
          <div className="card-glass p-8 space-y-6">

            {/* Rubrik 1 */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                1. Pengetahuan
              </h2>
              <p className="text-gray-600 space-y-2">
                Penilaian ini dilakukan melalui ulangan dengan menguji penguasaan konsep dari 3 materi pembelajaran.
                <br /><br />
                <strong>Materi 1:</strong> Menguji pemahaman terhadap cara kerja Wifi (2 Soal). <br />
                <strong>Materi 2:</strong> Menguji kemampuan dalam menganalisis pentingnya keamanan Wifi (2 Soal). <br />
                <strong>Materi 3:</strong> Menguji kemampuan dalam menganalisis dan memecahkan masalah dalam mengkonfigurasi jaringan wifi (2 Soal). <br /><br />
                <strong>Total Keseluruhan:</strong> 3 Materi, 6 Soal. <br /><br />
                <strong>Catatan:</strong> Hasil ulangan akan digunakan sebagai dasar untuk remedial atau pengayaan.
              </p>
            </div>

            {/* Rubrik 2 */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                2. Keterampilan
              </h2>

              {/* Praktikum */}
              <h3 className="font-semibold text-gray-700 mb-1">A. Praktikum</h3>
              <p className="text-gray-600 mb-3">
                <strong>Komponen yang Dinilai (Skor Maksimal per komponen: 4):</strong>
                <br /><br />

                <strong>1. Persiapan Setup (Penyiapan Lingkungan Simulasi):</strong>  
                Menguji penyiapan perangkat (AP/Router), koneksi kabel, penggantian modul ke Wireless Card, dan pengaturan konfigurasi Router.
                <br /><br />

                <strong>2. Pelaksanaan Konfigurasi (Pengaturan Access Point Inti):</strong>  
                Konfigurasi IP DHCP router, mematikan DHCP Server AP dan perangkat klien, pengaturan SSID unik, serta memilih protokol keamanan WPA2-PSK beserta passphrase.
                <br /><br />

                <strong>3. Keberhasilan Koneksi (Verifikasi TP 6):</strong>  
                Menghubungkan SSID dan memasukkan password pada perangkat klien, menguji keberhasilan perangkat terhubung dan memperoleh IP melalui DHCP, serta memastikan ping ke router utama berhasil.
              </p>

              {/* Presentasi */}
              <h3 className="font-semibold text-gray-700 mb-1">B. Presentasi</h3>
              <p className="text-gray-600">
                <strong>Komponen yang Dinilai (Skor Maksimal per komponen: 4):</strong>
                <br /><br />

                <strong>1. Kejelasan Langkah Kerja (Menjelaskan Konfigurasi):</strong>  
                Menjelaskan langkah konfigurasi secara runtut, penggunaan istilah teknis yang tepat, dan menunjukkan bukti screenshot atau contoh hasil kerja.
                <br /><br />

                <strong>2. Analisis Troubleshooting (Critical Thinking):</strong>  
                Menjelaskan masalah yang ditemui, memberikan solusi teknis yang efektif dan logis, serta menganalisis sebab-akibat troubleshooting.
                <br /><br />

                <strong>3. Sikap Komunikasi (Verifikasi TP 6):</strong>  
                Penyampaian yang percaya diri, menjawab pertanyaan dengan baik, dan menggunakan bahasa teknis yang sopan dan terstruktur.
              </p>
            </div>

            {/* Rubrik 3 */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                3. Sikap
              </h2>
              <p className="text-gray-600">

                <strong>Komponen yang Dinilai (Skor Maksimal per komponen: 4):</strong>
                <br /><br />

                <strong>1. Partisipasi & Kolaborasi:</strong>  
                Menguji kontribusi aktif anggota kelompok, pembagian tugas yang adil, serta kerjasama yang baik.
                <br /><br />

                <strong>2. Tanggung Jawab dan Ketekunan:</strong>  
                Menyelesaikan tugas tepat waktu, tekun dalam troubleshooting, dan mampu bekerja mandiri.
                <br /><br />

                <strong>3. Penerimaan Kritik (Verifikasi TP 6):</strong>  
                Menerima kritik dengan baik, memperbaiki hasil kerja berdasarkan saran, dan berkomunikasi secara sopan/logis.
              </p>
            </div>

            {/* Back button */}
            <div className="pt-6 text-center">
              <button
                onClick={() => router.push('/pendahuluan')}
                className="btn-primary px-6 py-3 rounded-lg font-semibold"
              >
                Kembali ke Pendahuluan
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center">
        <p className="text-gray-600 text-sm">
          © 2025 Aurylia | ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  )
}
