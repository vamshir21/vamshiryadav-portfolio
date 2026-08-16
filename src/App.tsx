import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { SignalContext } from "./signal";
import { CanvasBackdrop } from "./three/Experience";
import { Nav } from "./components/Nav";
import { Cursor, Preloader } from "./components/Chrome";
import { HomePage } from "./pages/Home";
import { BlogIndex, BlogPost } from "./pages/Blog";
import { ResumePage } from "./pages/Resume";
import { ContactRedirect } from "./pages/ContactRedirect";

function HashScroller() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (location.pathname !== "/") {
      window.scrollTo({ top: 0 });
    }
  }, [location]);
  return null;
}

export default function App() {
  const [intensity, setIntensity] = useState(1);
  const [ready, setReady] = useState(false);
  const [booting, setBooting] = useState(true);
  const onDone = useCallback(() => setBooting(false), []);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, anchors: false });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return (
    <SignalContext.Provider value={{ intensity, setIntensity, ready, setReady }}>
      {booting && <Preloader onDone={onDone} />}
      <Cursor />
      <div className="grain" />
      <div className="vignette" />
      <CanvasBackdrop />
      <BrowserRouter>
        <HashScroller />
        <Nav />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactRedirect />} />
        </Routes>
      </BrowserRouter>
    </SignalContext.Provider>
  );
}
