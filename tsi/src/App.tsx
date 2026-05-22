import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from "./pages/Home.tsx";
import { Aboutus } from "./pages/Aboutus.tsx";
import { Contacts } from "./pages/Contacts.tsx";
import { Autorization } from "./pages/Autorization.tsx";
import { Link } from "react-router";
import { Header } from "./components/Header.tsx";
import { Footer } from "./components/Footer.tsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        {/* Header - fixed on top */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-[#FFFAD7] shadow-md">
          <Header />
        </div>

        {/* Main content with proper spacing */}
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 pt-24 pb-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<Aboutus />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/sign" element={<Autorization />} />
            </Routes>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
