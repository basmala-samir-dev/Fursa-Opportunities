import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './Components/AuthContext/AuthContext'
import AppRoutes from './Components/AppRoutes/AppRoutes'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App