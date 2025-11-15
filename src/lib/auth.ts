// FRONTEND ONLY (tanpa backend)

// Selalu anggap user ADA
export const getUser = () => {
  return {
    name: "Siswa Demo",
    role: "siswa",
  }
}

export const getToken = () => {
  return "dummy-token"
}

// Selalu TRUE supaya halaman tidak redirect ke login
export const isAuthenticated = () => {
  return true
}

export const logout = () => {
  console.log("Logout disabled (frontend-only mode)")
}

// Mode siswa aktif
export const isGuru = () => false
export const isSiswa = () => true
