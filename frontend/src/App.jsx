import { ThemeProvider } from "@/pages/Landing/theme-provider"
// import { Navbar } from "@/components/Navbar"
import { Hero } from "@/pages/Landing/Hero"
import { Features } from "@/pages/Landing/Features"
import { CTA } from "@/pages/Landing/CTA"
import { Footer } from "@/components/Footer"
import { Header } from "./pages/Landing/Header"
// import { HowItWorks } from "./components/HowItWorks"
import { Pricing } from "./pages/Landing/Pricing"
import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header />
        <Hero />
        <Features />
        <HeroValuationSection/>
        {/* <HowItWorks/> */}
        <Pricing/>
        <CTA />
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
