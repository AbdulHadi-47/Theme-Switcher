import { useState } from 'react'
import './App.css'
import { ThemeProvider } from './context/theme'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'
import { useEffect } from 'react'

function App() {
  const [themeMode, setThemeMode] = useState("light")
  const [bgcolor, setbgcolor] = useState("bg-light")

  const lightTheme = () => {
    setThemeMode("light")
  }
  const darkTheme = () => {
    setThemeMode("dark")
  }
  const darkBg = () => {
    setbgcolor("bg-light")
  }

  const lightBg = () => {
    setbgcolor("bg-dark")
  }

  useEffect(() => {
    document.querySelector('html').classList.remove("light", "dark")
    document.querySelector('html').classList.add(themeMode)
    // document.querySelector('body').style.background.remove('bg-black', 'bg-white')
    document.body.classList.toggle("bg-slate-900", bgcolor);
    document.body.classList.toggle("text-white", bgcolor);
  }, [themeMode])

  return (
    <ThemeProvider value={{themeMode, lightTheme, darkTheme, darkBg, lightBg}}>
      <div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn />
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       <Card />
                    </div>
                </div>
                </div>
    
    </ThemeProvider>
  )
}

export default App
