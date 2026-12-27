import { BrowserRouter, Routes, Route } from "react-router-dom"
import GoogleSignup from "./Components/Auth/GoogleSignup"
import AuthCallback from "./Components/Auth/AuthCallback"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GoogleSignup />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
