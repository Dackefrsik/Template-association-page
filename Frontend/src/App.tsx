import { useState } from "react"
import { useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Main  from "./components/Main"
import Footer from "./components/Footer"

function App() {

  const [tabb, setTab] = useState<string>("")
  const location = useLocation()

  return (
    <>
      <Navbar setTab={setTab} title={location.pathname === "/admin" ? "Admin" : "Home"}/>
      <Main tabb={tabb}/>
      <Footer/>
      
    </>
  )
}

export default App
