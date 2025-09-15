import Navbar from "./Components/Navbar"
import Landing from "./Components/Landing"
import Features from "./Components/Features"
import Footer from "./Components/Footer"

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <Landing />
        <Features />
        <Footer />
      </main>
    </div>
  )
}

export default App
