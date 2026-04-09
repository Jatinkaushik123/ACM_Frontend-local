import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"

import Navbar from "./components/Navbar/Navbar.jsx"
import Home from "./pages/Home/Home.jsx"
import Events from "./pages/Events/Events.jsx"
import Blogs from "./pages/Blogs/Blogs.jsx"
import Team from "./pages/Team/Team.jsx"
import Gallery from "./pages/Gallery/Gallery.jsx"
import Footer from "./components/Footer/Footer.jsx"
import Login from "./pages/Auth/Login.jsx"
import Preloader from "./components/Preloader.jsx"

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent({ logo, classname, buttons, links }) {
  const location = useLocation()
  const isHome = location.pathname === "/"
  const isLogin = location.pathname === "/login"

  return (
    <>
      <ScrollToTop />
      {!isLogin && (
        <Navbar
          logo={logo}
          className={classname}
          buttons={buttons}
          links={links}
        />
      )}
      <div
        style={{
          marginTop: isHome || isLogin ? 0 : "8rem",
          marginBottom: isHome || isLogin ? 0 : "2rem",
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/team" element={<Team />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
      {!isLogin && <Footer />}
    </>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  const links = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    { name: "Blogs", href: "/blogs" },
    { name: "Team", href: "/team" },
    { name: "Gallery", href: "/gallery" },
  ]

  const logo = { src: "acmlogo.png", alt: "ACM Logo", href: "/" }
  const buttons = [
    {
      text: "Duality",
      href: "https://duality-frontend-six.vercel.app/",
      type: "primary",
    },
  ]
  const classname = "bg-white shadow-md"

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <>
        <Preloader onComplete={handlePreloaderComplete} />
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
          <BrowserRouter>
            <AppContent
              logo={logo}
              classname={classname}
              buttons={buttons}
              links={links}
            />
          </BrowserRouter>
        </div>
      </>
    );
  }

  return (
    <BrowserRouter>
      <AppContent
        logo={logo}
        classname={classname}
        buttons={buttons}
        links={links}
      />
    </BrowserRouter>
  )
}

export default App;
