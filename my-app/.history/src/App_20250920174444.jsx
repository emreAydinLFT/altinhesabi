import React from "react"
import LoginPageBootstrap from "./components/LoginPageBootstrap"

function App() {
  const handleLoginSuccess = () => {
    alert("Giriş başarılı! 🎉")
  }

  return (
    <div>
      <LoginPageBootstrap onSuccess={handleLoginSuccess} />
    </div>
  )
}

export default App
