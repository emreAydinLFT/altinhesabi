import React, { useState } from 'react'

export default function LoginPageBootstrap({ onSuccess }) {
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'E-posta gerekli.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Geçerli bir e-posta girin.'
    if (!form.password) e.password = 'Şifre gerekli.'
    else if (form.password.length < 6) e.password = 'Şifre en az 6 karakter olmalı.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (ev) => {
    const { name, type, value, checked } = ev.target
    setForm((s) => ({ ...s, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    setErrors({})

    try {
      // Simülasyon (backend yok)
      await new Promise((r) => setTimeout(r, 800))
      onSuccess && onSuccess({ email: form.email })
    } catch (err) {
      setErrors({ server: err.message || 'Sunucu hatası. Tekrar deneyin.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex vh-100 align-items-center justify-content-center bg-light p-3">
      <div className="card shadow-sm" style={{ maxWidth: 420, width: '100%' }}>
        <div className="card-body p-4">
          <h5 className="card-title text-center mb-3">Hesabınıza giriş yapın</h5>

          {errors.server && <div className="alert alert-danger">{errors.server}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">E-posta</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`form-control ${errors.email ? 'is-invalid' : form.email ? 'is-valid' : ''}`}
                aria-invalid={errors.email ? 'true' : 'false'}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Şifre</label>
              <div className="input-group">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Şifrenizi girin"
                  className={`form-control ${errors.password ? 'is-invalid' : form.password ? 'is-valid' : ''}`}
                  aria-invalid={errors.password ? 'true' : 'false'}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword((s) => !s)}
                >
                  {showPassword ? 'Gizle' : 'Göster'}
                </button>
              </div>
              {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="remember">Beni hatırla</label>
              </div>
              <a href="#" className="small">Şifremi unuttum</a>
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Giriş yapılıyor...
                </>
              ) : (
                'Giriş Yap'
              )}
            </button>
          </form>
