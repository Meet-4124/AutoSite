// // import { ThemeProvider } from "@/pages/Landing/theme-provider"
// // // import { Navbar } from "@/components/Navbar"
// // import { Hero } from "@/pages/Landing/Hero"
// // import { Features } from "@/pages/Landing/Features"
// // import { CTA } from "@/pages/Landing/CTA"
// // import { Footer } from "@/components/Footer"
// // import { Header } from "./pages/Landing/Header"
// // // import { HowItWorks } from "./components/HowItWorks"
// // import { Pricing } from "./pages/Landing/Pricing"
// // import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"

// // function App() {
// //   return (
// //     <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
// //       <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
// //         <Header />
// //         <Hero />
// //         <Features />
// //         <HeroValuationSection/>
// //         {/* <HowItWorks/> */}
// //         <Pricing/>
// //         <CTA />
// //         <Footer />
// //       </div>
// //     </ThemeProvider>
// //   )
// // }

// // export default App

// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { ThemeProvider } from "@/pages/Landing/theme-provider"
// import { Header } from "./pages/Landing/Header"
// import { Footer } from "@/components/Footer"

// // Landing Page Components
// import { Hero } from "@/pages/Landing/Hero"
// import { Features } from "@/pages/Landing/Features"
// import { CTA } from "@/pages/Landing/CTA"
// import { Pricing } from "./pages/Landing/Pricing"
// import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"

// // Auth Pages
// import LoginPage from "./pages/Auth/LoginPage"
// import { Registration } from './pages/Auth/Registration';

// // Landing Page Component
// const LandingPage = () => {
//   return (
//     <>
//       <Hero />
//       <Features />
//       <HeroValuationSection/>
//       {/* <HowItWorks/> */}
//       <Pricing/>
//       <CTA />
//     </>
//   )
// }

// function App() {
//   return (
//     <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
//       <Router>
//         <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//           <Header />
          
//           <Routes>
//             {/* Landing Page Route */}
//             <Route path="/" element={<LandingPage />} />
            
//             {/* Auth Routes */}
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/register" element={<Registration />} />
            
//             {/* TODO: Add more routes as we build them */}
//             {/* <Route path="/register" element={<RegisterPage />} /> */}
//             {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
//             {/* <Route path="/portfolio" element={<PortfolioPage />} /> */}
//           </Routes>
          
//           <Footer />
//         </div>
//       </Router>
//     </ThemeProvider>
//   )
// }

// export default App




// AFTER LOGIN SIGNUP
// App.jsx
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from "@/pages/Landing/theme-provider"

// // Landing Page Components
// import { Header } from "./pages/Landing/Header"
// import { Hero } from "@/pages/Landing/Hero"
// import { Features } from "@/pages/Landing/Features"
// import { CTA } from "@/pages/Landing/CTA"
// import { Pricing } from "./pages/Landing/Pricing"
// import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"
// import { Footer } from "@/components/Footer"

// // Auth Pages
// import LoginPage from "./pages/Auth/LoginPage"
// import { Registration } from './pages/Auth/Registration';

// // Landing Page Component
// const LandingPage = () => {
//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//       <Header />
//       <Hero />
//       <Features />
//       <HeroValuationSection/>
//       <Pricing/>
//       <CTA />
//       <Footer />
//     </div>
//   )
// }

// // Auth Layout Component (No Header/Footer)
// const AuthLayout = ({ children }) => {
//   return (
//     <div className="min-h-screen">
//       {children}
//     </div>
//   )
// }

// function App() {
//   return (
//     <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
//       <Router>
//         <Routes>
//           {/* Landing Page Route */}
//           <Route path="/" element={<LandingPage />} />
          
//           {/* Auth Routes - Standalone (No Header/Footer) */}
//           <Route path="/login" element={
//             <AuthLayout>
//               <LoginPage />
//             </AuthLayout>
//           } />
          
//           <Route path="/register" element={
//             <AuthLayout>
//               <Registration />
//             </AuthLayout>
//           } />

//           {/* Future Auth Routes */}
//           <Route path="/verify-email" element={
//             <AuthLayout>
//               <div>Email Verification Page - Coming Soon</div>
//             </AuthLayout>
//           } />
          
//           <Route path="/forgot-password" element={
//             <AuthLayout>
//               <div>Forgot Password Page - Coming Soon</div>
//             </AuthLayout>
//           } />

//           {/* Future Dashboard Routes */}
//           <Route path="/dashboard" element={<div>Dashboard - Coming Soon</div>} />
//           <Route path="/websites" element={<div>Websites - Coming Soon</div>} />
//           <Route path="/performance" element={<div>Performance - Coming Soon</div>} />
//           <Route path="/security" element={<div>Security - Coming Soon</div>} />
//           <Route path="/team" element={<div>Team - Coming Soon</div>} />
//           <Route path="/settings" element={<div>Settings - Coming Soon</div>} />

//           {/* Catch all route - 404 */}
//           <Route path="*" element={
//             <div className="min-h-screen flex items-center justify-center">
//               <div className="text-center">
//                 <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
//                 <p className="mt-2">The page you're looking for doesn't exist.</p>
//                 <a href="/" className="text-blue-600 hover:text-blue-500 mt-4 inline-block">
//                   ← Back to Home
//                 </a>
//               </div>
//             </div>
//           } />
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   )
// }

// export default App


// // App.jsx (Updated with Dashboard)
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from "@/pages/Landing/theme-provider"

// // Landing Page Components
// import { Header } from "./pages/Landing/Header"
// import { Hero } from "@/pages/Landing/Hero"
// import { Features } from "@/pages/Landing/Features"
// import { CTA } from "@/pages/Landing/CTA"
// import { Pricing } from "./pages/Landing/Pricing"
// import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"
// import { Footer } from "@/components/Footer"

// // Auth Pages
// import LoginPage from "./pages/Auth/LoginPage"
// import { Registration } from './pages/Auth/Registration';
// import EmailVerification from './pages/Auth/EmailVerification';
// import ForgotPassword from './pages/Auth/ForgotPassword';

// // Dashboard
// import DashboardLayout from './layouts/DashboardLayout';
// import DashboardOverview from './pages/Dashboard/DashboardOverview';
// import ProtectedRoute from './components/ProtectedRoute';

// // Landing Page Component
// const LandingPage = () => {
//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//       <Header />
//       <Hero />
//       <Features />
//       <HeroValuationSection/>
//       <Pricing/>
//       <CTA />
//       <Footer />
//     </div>
//   )
// }

// // Auth Layout Component (No Header/Footer)
// const AuthLayout = ({ children }) => {
//   return (
//     <div className="min-h-screen">
//       {children}
//     </div>
//   )
// }

// function App() {
//   return (
//     <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
//       <Router>
//         <Routes>
//           {/* Landing Page Route */}
//           <Route path="/" element={<LandingPage />} />
          
//           {/* Auth Routes - Standalone (No Header/Footer) */}
//           <Route path="/login" element={
//             <AuthLayout>
//               <LoginPage />
//             </AuthLayout>
//           } />
          
//           <Route path="/register" element={
//             <AuthLayout>
//               <Registration />
//             </AuthLayout>
//           } />

//           <Route path="/verify-email" element={
//             <AuthLayout>
//               <EmailVerification />
//             </AuthLayout>
//           } />
          
//           <Route path="/forgot-password" element={
//             <AuthLayout>
//               <ForgotPassword />
//             </AuthLayout>
//           } />

//           {/* Protected Dashboard Routes */}
//           <Route path="/dashboard" element={
//             <ProtectedRoute>
//               <DashboardLayout />
//             </ProtectedRoute>
//           }>
//             <Route index element={<DashboardOverview />} />
            
//             {/* Future nested routes */}
//             <Route path="integrity" element={<div>Integrity Page - Coming Soon</div>} />
//             <Route path="sentinel" element={<div>Sentinel Page - Coming Soon</div>} />
//             <Route path="cms" element={<div>CMS Page - Coming Soon</div>} />
//             <Route path="profile" element={<div>Profile Page - Coming Soon</div>} />
//           </Route>

//           {/* Catch all route - 404 */}
//           <Route path="*" element={
//             <div className="min-h-screen flex items-center justify-center">
//               <div className="text-center">
//                 <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
//                 <p className="mt-2">The page you're looking for doesn't exist.</p>
//                 <a href="/" className="text-blue-600 hover:text-blue-500 mt-4 inline-block">
//                   ← Back to Home
//                 </a>
//               </div>
//             </div>
//           } />
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   )
// }

// export default App


// ======================================================================================================= 
// FOR TESTING
// App.jsx - TESTING MODE (Direct access to all pages)
// For PRODUCTION: Uncomment the ProtectedRoute sections marked with // PRODUCTION:

// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from "@/pages/Landing/theme-provider"

// // Landing Page Components
// import { Header } from "./pages/Landing/Header"
// import { Hero } from "@/pages/Landing/Hero"
// import { Features } from "@/pages/Landing/Features"
// import { CTA } from "@/pages/Landing/CTA"
// import { Pricing } from "./pages/Landing/Pricing"
// import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"
// import { Footer } from "@/components/Footer"

// // Auth Pages
// import LoginPage from "./pages/Auth/LoginPage"
// import { Registration } from './pages/Auth/Registration';
// import EmailVerification from './pages/Auth/EmailVerification';
// import ForgotPassword from './pages/Auth/ForgotPassword';

// // Dashboard
// import DashboardLayout from './layouts/DashboardLayout';
// import DashboardOverview from './pages/Dashboard/DashboardOverview';

// // PRODUCTION: Uncomment this for authentication
// import ProtectedRoute from './components/ProtectedRoute';


// // Landing Page Component
// const LandingPage = () => {
//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//       <Header />
//       <Hero />
//       <Features />
//       <HeroValuationSection/>
//       <Pricing/>
//       <CTA />
//       <Footer />
//     </div>
//   )
// }

// // Auth Layout Component (No Header/Footer)
// const AuthLayout = ({ children }) => {
//   return (
//     <div className="min-h-screen">
//       {children}
//     </div>
//   )
// }

// function App() {
//   return (
//     <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
//       <Router>
//         <Routes>
//           {/* Landing Page Route */}
//           <Route path="/" element={<LandingPage />} />
          
//           {/* Auth Routes - Standalone (No Header/Footer) */}
//           <Route path="/login" element={
//             <AuthLayout>
//               <LoginPage />
//             </AuthLayout>
//           } />
          
//           <Route path="/register" element={
//             <AuthLayout>
//               <Registration />
//             </AuthLayout>
//           } />

//           <Route path="/verify-email" element={
//             <AuthLayout>
//               <EmailVerification />
//             </AuthLayout>
//           } />
          
//           <Route path="/forgot-password" element={
//             <AuthLayout>
//               <ForgotPassword />
//             </AuthLayout>
//           } />

//           {/* 🧪 TESTING MODE: Dashboard Routes (Direct Access) */}
//           {/* PRODUCTION: Wrap these routes with ProtectedRoute like this: */}
          
//           <Route path="/dashboard" element={
//             <ProtectedRoute>
//               <DashboardLayout />
//             </ProtectedRoute>
//           } />
          
         
          
//           {/*<Route path="/dashboard" element={<DashboardLayout />}>
//             <Route index element={<DashboardOverview />} />
            
//             Dashboard Nested Routes - All directly accessible for testing
//             <Route path="integrity" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Integrity Page</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - Website integrity monitoring and checks</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/integrity</code>
//                   </p>
//                 </div>
//               </div>
//             } />
            
//             <Route path="sentinel" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Sentinel Page</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - AI-powered content monitoring and fact checking</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/sentinel</code>
//                   </p>
//                 </div>
//               </div>
//             } />
            
//             <Route path="cms" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">CMS Page</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - Content management system integration</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/cms</code>
//                   </p>
//                 </div>
//               </div>
//             } />
            
//             <Route path="profile" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Profile Page</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - User profile and account settings</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/profile</code>
//                   </p>
//                 </div>
//               </div>
//             } />

//             Additional future routes for testing 
//             <Route path="websites" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Websites Management</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - Manage all your monitored websites</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/websites</code>
//                   </p>
//                 </div>
//               </div>
//             } />

//             <Route path="performance" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Performance Analytics</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - Detailed website performance metrics</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/performance</code>
//                   </p>
//                 </div>
//               </div>
//             } />

//             <Route path="security" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Security Overview</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - Security monitoring and threat detection</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/security</code>
//                   </p>
//                 </div>
//               </div>
//             } />

//             <Route path="team" element={
//               <div className="p-8 text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Team Management</h1>
//                 <p className="text-gray-600 dark:text-gray-400">Coming Soon - Manage team members and permissions</p>
//                 <div className="mt-8 p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     🧪 Testing Mode: This page is directly accessible<br/>
//                     URL: <code>/dashboard/team</code>
//                   </p>
//                 </div>
//               </div>
//             } />
//           </Route>

//            Quick Test Routes for Direct Access 
//           <Route path="/test" element={
//             <div className="min-h-screen bg-white dark:bg-gray-900 p-8">
//               <div className="max-w-4xl mx-auto">
//                 <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">🧪 Testing Dashboard</h1>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {[
//                     { name: 'Dashboard Overview', url: '/dashboard', desc: 'Main dashboard with cards' },
//                     { name: 'Integrity', url: '/dashboard/integrity', desc: 'Website integrity monitoring' },
//                     { name: 'Sentinel', url: '/dashboard/sentinel', desc: 'AI content monitoring' },
//                     { name: 'CMS', url: '/dashboard/cms', desc: 'Content management' },
//                     { name: 'Profile', url: '/dashboard/profile', desc: 'User profile settings' },
//                     { name: 'Websites', url: '/dashboard/websites', desc: 'Website management' },
//                     { name: 'Performance', url: '/dashboard/performance', desc: 'Performance analytics' },
//                     { name: 'Security', url: '/dashboard/security', desc: 'Security overview' },
//                     { name: 'Team', url: '/dashboard/team', desc: 'Team management' }
//                   ].map((page) => (
//                     <a 
//                       key={page.url}
//                       href={page.url}
//                       className="block p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg hover:shadow-3xl transition-all duration-300 transform hover:scale-[1.02]"
//                     >
//                       <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{page.name}</h3>
//                       <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{page.desc}</p>
//                       <code className="text-xs text-blue-600 dark:text-blue-400">{page.url}</code>
//                     </a>
//                   ))}
//                 </div>
                
//                 <div className="mt-12 p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
//                   <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚠️ Testing Mode Active</h3>
//                   <p className="text-sm text-yellow-700 dark:text-yellow-300">
//                     All dashboard pages are directly accessible without authentication. 
//                     When ready for production, uncomment the ProtectedRoute sections in App.jsx.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           } />

//          Catch all route - 404 
//           <Route path="*" element={
//             <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
//               <div className="text-center">
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-white">404 - Page Not Found</h1>
//                 <p className="mt-2 text-gray-600 dark:text-gray-400">The page you're looking for doesn't exist.</p>
//                 <div className="mt-6 space-x-4">
//                   <a href="/" className="text-blue-600 hover:text-blue-500 font-medium">
//                     ← Back to Home
//                   </a>
//                   <a href="/test" className="text-blue-600 hover:text-blue-500 font-medium">
//                     View Test Dashboard
//                   </a>
//                 </div>
//               </div>
//             </div>
//           } />*/}
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   )
// }

// export default App
// =========================================================================
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from "@/pages/Landing/theme-provider"

// Landing Page Components
import { Header } from "./pages/Landing/Header"
import { Hero } from "@/pages/Landing/Hero"
import { Features } from "@/pages/Landing/Features"
import { CTA } from "@/pages/Landing/CTA"
import { Pricing } from "./pages/Landing/Pricing"
import { HeroValuationSection } from "./pages/Landing/HeroValuationSection"
import { Footer } from "@/components/Footer"

// Auth Pages
import LoginPage from "./pages/Auth/LoginPage"
import { Registration } from './pages/Auth/Registration';
import EmailVerification from './pages/Auth/EmailVerification';
import ForgotPassword from './pages/Auth/ForgotPassword';

// Dashboard Layout & Pages
import DashboardLayout from './layouts/DashboardLayout';
import DashboardOverview from './pages/Dashboard/DashboardOverview';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';

// Landing Page Component
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header />
      <Hero />
      <Features />
      <HeroValuationSection/>
      <Pricing/>
      <CTA />
      <Footer />
    </div>
  )
}

// Auth Layout Component (Clean, No Header/Footer)
const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}

// Coming Soon Component for Dashboard Sub-pages
const ComingSoonPage = ({ title, description }) => {
  return (
    <div className="p-8 text-center">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {title}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {description}
        </p>
        <div className="p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl rounded-lg">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This feature is currently under development and will be available soon.
          </p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="autosite-ui-theme">
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Authentication Routes */}
          <Route path="/login" element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          } />
          
          <Route path="/register" element={
            <AuthLayout>
              <Registration />
            </AuthLayout>
          } />

          <Route path="/verify-email" element={
            <AuthLayout>
              <EmailVerification />
            </AuthLayout>
          } />
          
          <Route path="/forgot-password" element={
            <AuthLayout>
              <ForgotPassword />
            </AuthLayout>
          } />

          {/* Protected Dashboard Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            {/* Dashboard Home - Shows Overview */}
            <Route index element={<DashboardOverview />} />
            
            {/* Dashboard Sub-pages */}
            <Route path="integrity" element={
              <ComingSoonPage 
                title="Integrity Monitoring" 
                description="Advanced website integrity monitoring and automated checks to ensure your site remains secure and functional."
              />
            } />
            
            <Route path="sentinel" element={
              <ComingSoonPage 
                title="AI Sentinel" 
                description="AI-powered content monitoring and fact-checking to maintain the accuracy and quality of your website content."
              />
            } />
            
            <Route path="cms" element={
              <ComingSoonPage 
                title="Content Management" 
                description="Seamless integration with popular CMS platforms for centralized content management and monitoring."
              />
            } />
            
            <Route path="profile" element={
              <ComingSoonPage 
                title="Profile Settings" 
                description="Manage your account settings, preferences, and organization details from your personalized profile."
              />
            } />

            {/* Additional Dashboard Features */}
            <Route path="websites" element={
              <ComingSoonPage 
                title="Website Management" 
                description="Comprehensive management interface for all your monitored websites with detailed analytics and controls."
              />
            } />

            <Route path="performance" element={
              <ComingSoonPage 
                title="Performance Analytics" 
                description="In-depth performance metrics, Core Web Vitals tracking, and optimization recommendations for your websites."
              />
            } />

            <Route path="security" element={
              <ComingSoonPage 
                title="Security Overview" 
                description="Real-time security monitoring, threat detection, and vulnerability assessments for comprehensive protection."
              />
            } />

            <Route path="team" element={
              <ComingSoonPage 
                title="Team Management" 
                description="Collaborate with your team members, manage permissions, and control access to your website monitoring dashboard."
              />
            } />

            <Route path="settings" element={
              <ComingSoonPage 
                title="Account Settings" 
                description="Configure notifications, billing preferences, integrations, and other account-related settings."
              />
            } />
          </Route>

          {/* Redirect /dashboard/* to login if not authenticated */}
          <Route path="/dashboard/*" element={
            <ProtectedRoute>
              <Navigate to="/dashboard" replace />
            </ProtectedRoute>
          } />

          {/* Catch-all route - 404 */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
              <div className="text-center max-w-md mx-auto px-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  404 - Page Not Found
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  The page you're looking for doesn't exist or has been moved.
                </p>
                <div className="space-y-3">
                  <a 
                    href="/" 
                    className="block w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                  >
                    ← Back to Home
                  </a>
                  <a 
                    href="/dashboard" 
                    className="block w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-lg transition-colors"
                  >
                    Go to Dashboard
                  </a>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
