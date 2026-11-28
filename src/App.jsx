// App.jsx — routes, layout shell, theme provider
import { lazy, Suspense, useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SplitFlapText from './components/SplitFlapText';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

const PoemBookPage = lazy(() => import('./pages/PoemBook'));

export default function App() {
  const { theme } = useTheme();
  const [introComplete, setIntroComplete] = useState(false);
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  return (
    <BrowserRouter>
      {introComplete ? (
        <>
          <Navbar theme={theme} />
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route
              path="/poem-book"
              element={
                <Suspense fallback={<main className="pt-24 text-center text-ink-muted" role="status">Opening book reader...</main>}>
                  <PoemBookPage />
                </Suspense>
              }
            />
            <Route path="*" element={<Home theme={theme} />} />
          </Routes>
          <Footer />
        </>
      ) : (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg px-4" role="status" aria-busy="true">
          <SplitFlapText
            words={['Preparing...', "It's Here!"]}
            onComplete={finishIntro}
            loop={false}
            cycleDelay={1250}
            finalDelay={80}
            flipDuration={0.045}
            stagger={0.012}
            flipsPerChar={2}
            charset="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.! "
            padTo={10}
            align="center"
            order="center"
            fontSize="clamp(22px, 5vw, 48px)"
            gap={4}
            tileRadius={5}
            tileColor="var(--color-surface)"
            textColor="var(--color-accent)"
            depth={0.7}
          />
        </div>
      )}
    </BrowserRouter>
  );
}
