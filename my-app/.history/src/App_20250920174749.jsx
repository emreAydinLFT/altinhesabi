import React, { useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  const handleLogin = (e) => {
    e.preventDefault()
    if (email === "test@example.com" && password === "123456") {
      setMessage("Giriş başarılı! 🎉")
    } else {
      setMessage("E-posta veya şifre yanlış ❌")
    }
  }

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <div className="card p-4 shadow" style={{ maxWidth: 400, width: '100%' }}>
        <h3 className="text-center mb-3">Giriş Yap</h3>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">E-posta</label>
            <input
              type="email"
              id="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Şifre</label>
            <input
              type="password"
              id="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifrenizi girin"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Giriş Yap</button>
        </form>

        {message && (
          <div className={`mt-3 alert ${message.includes("başarılı") ? "alert-success" : "alert-danger"}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
