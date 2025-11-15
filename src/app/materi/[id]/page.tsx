"use client";

import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import LocalVideoPlayer from "@/components/LocalVideoPlayer";

/* ============================
      DATA MATERI + KUIS
=============================== */

const materiList: any = {
  "1": {
    title: "Cara Kerja Nirkabel WiFi",
    video_url: "/videos/materi-1-cara-kerja-wifi.mp4",
    description: "Video dasar tentang cara kerja jaringan WiFi.",
    quiz: [
      {
        question:
          'Di rumah digital Fathia, ia sering bertanya-tanya bagaimana pesan teks yang ia ketik di ponsel bisa sampai ke internet. Ia tahu bahwa data teksnya adalah data digital, tetapi yang bergerak di udara adalah gelombang radio. Ia mengamati bahwa ada satu alat di rumahnya yang menjadi titik pusat, yang bertugas mengambil data digital dari internet dan mengubahnya menjadi gelombang radio, dan sebaliknya. Alat utama apakah yang digambarkan sebagai "Pusatnya" yang bertugas menerjemahkan data digital dari internet menjadi gelombang radio (biasanya pada frekuensi 2.4 atau 5 GHz) dan menyebarkannya ke udara?',
        options: [
          "Alat tersebut adalah Modem, karena ia yang pertama kali menerima sinyal internet dari kabel. ",
          "Alat tersebut adalah Router WiFi, karena ia yang mengubah data digital menjadi gelombang radio dan memancarkannya ke udara, menjadikannya pusat jaringan nirkabel.",
          "Alat tersebut adalah Adaptor Nirkabel di ponsel Fathia, karena ia yang paling dekat dengan Fathia.",
          "Alat tersebut adalah Kabel Coaxial, karena ia yang membawa sinyal dari jalan ke dalam rumah.",
        ],
        answer: 1, // index jawaban benar
      },
    ],
  },

  "2": {
    title: "Keamanan Jaringan Wifi",
    video_url: "/videos/materi-2-keamanan-wifi.mp4",
    description: "Cara amankan jaringan WiFi.",
    quiz: [
      {
        question:
          "Seorang pemilik kedai kopi, Bu Rini, ingin meningkatkan keamanan WiFi untuk pelanggannya. Saat ini, Bu Rini menggunakan sistem yang dia tahu masih bisa diretas, tetapi dia berpikir itu sudah cukup karena lebih baik dari yang paling lama. Namun, pelanggan setianya, Pak Tono, yang sering melakukan transaksi bisnis penting di kedai tersebut, selalu khawatir. Pak Tono tahu bahwa data yang dikirimkan lewat udara dapat dengan mudah dibaca orang lain jika tidak dilindungi. Pak Tono meminta Bu Rini melakukan langkah keamanan mendasar yang berfokus pada kerahasiaan data saat berpindah dari perangkat ke router. Sistem keamanan WiFi apakah yang kemungkinan saat ini digunakan oleh Bu Rini (yang lebih baik dari yang paling lama, tetapi masih punya celah) dan langkah teknis apakah yang disarankan Pak Tono agar datanya tidak mudah dibaca orang lain?",
        options: [
          "Bu Rini saat ini menggunakan WEP. Pak Tono menyarankan Bu Rini untuk menggunakan enkripsi data, agar data yang dikirimkan lewat udara tidak mudah dibaca. ",
          "Bu Rini saat ini menggunakan WPA. Pak Tono menyarankan Bu Rini untuk menggunakan enkripsi data, agar data yang dikirimkan lewat udara tidak mudah dibaca.",
          "Bu Rini saat ini menggunakan WPA2. Pak Tono menyarankan Bu Rini untuk hanya membuat SSID dan password WiFi yang panjang.",
          "Bu Rini saat ini menggunakan WPA3. Pak Tono menyarankan Bu Rini untuk sering-sering memperbarui perangkat lunak router-nya.",
        ],
        answer: 1,
      },
    ],
  },

  "3": {
    title: "Konfigurasi Wifi",
    video_url: "/videos/materi-3-praktik-konfigurasi-wifi.mp4",
    description: "Cara konfigurasi access point.",
    quiz: [
      {
        question:
          "Pak Andi sedang mengatur DHCP Server pada Router di jaringan kecilnya. Ia memutuskan untuk menggunakan rentang IP standar Class C, yaitu 192.168.1.0/24. Ia ingin semua klien menerima IP secara otomatis dari pool DHCP yang dibuatnya (mulai dari 192.168.1.2 hingga 192.168.1.254). Namun, Pak Andi secara eksplisit mengecualikan IP 192.168.1.1 dari rentang DHCP. Mengapa Pak Andi perlu melakukan konfigurasi pengecualian IP (Excluded Address) tersebut?",
        options: [
          "Karena IP 192.168.1.1 adalah IP publik yang harus dialokasikan secara manual oleh penyedia layanan internet (ISP).",
          "Karena pool DHCP secara otomatis selalu dimulai dari alamat IP tertinggi (.254), dan pengecualian IP .1 diperlukan untuk menyeimbangkannya.",
          "Untuk menghemat daya pada Router, karena IP yang tidak digunakan oleh klien akan diistirahatkan dari proses DHCP.",
          "Untuk mencegah terjadinya konflik IP di mana alamat Default Gateway (Router) tidak akan dibagikan secara otomatis kepada perangkat klien.",
        ],
        answer: 3,
      },
    ],
  },
};

export default function MateriDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const materi = materiList[id];
  const [showQuiz, setShowQuiz] = useState(false);

  // STATE UNTUK KUIS
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  if (!materi) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Materi tidak ditemukan…</p>
      </div>
    );
  }

  const handleSubmitQuiz = () => {
    if (selectedOption === null) return;

    const correct = selectedOption === materi.quiz[0].answer;
    setIsCorrect(correct);
    setIsAnswered(true);
  };

  const handleNextMaterial = () => {
    const nextId = String(Number(id) + 1);

    if (materiList[nextId]) {
      router.push(`/materi/${nextId}`);
    } else {
      alert("Semua materi sudah selesai!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <h1 className="text-3xl font-bold mb-4">{materi.title}</h1>
        <p className="text-gray-700 mb-6">{materi.description}</p>

        <div className="bg-white p-6 rounded-xl shadow-md">
          {/* ===============================
               VIDEO MODE
          ================================= */}
          {!showQuiz && (
            <LocalVideoPlayer
              videoPath={materi.video_url}
              onVideoComplete={() => {}}
              onNextClicked={() => setShowQuiz(true)}
            />
          )}

          {/* ===============================
               QUIZ MODE
          ================================= */}
          {showQuiz && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Kuis Materi {id}</h2>

              <p className="font-medium">{materi.quiz[0].question}</p>

              <div className="space-y-3">
                {materi.quiz[0].options.map((opt: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedOption(index)}
                    className={`w-full text-left px-4 py-2 rounded-lg border 
                      ${
                        selectedOption === index
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-100"
                      }
                    `}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {!isAnswered && (
                <button
                  onClick={handleSubmitQuiz}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                  disabled={selectedOption === null}
                >
                  Submit Jawaban
                </button>
              )}

              {isAnswered && (
                <div className="space-y-4">
                  <p
                    className={`font-semibold ${
                      isCorrect ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {isCorrect
                      ? "Jawaban kamu benar!"
                      : "Jawaban salah. Coba perhatikan lagi materinya."}
                  </p>

                  <button
                    onClick={handleNextMaterial}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                  >
                    Lanjut ke Materi Berikutnya →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
