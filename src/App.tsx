import { lazy, Suspense } from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";

import Background from "./components/sideRays/Background";

import Loading from "./components/loading/Loading"
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
const SkillsPage = lazy(() => import("./pages/SkillsPage"))
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))

function App() {
  return (
    <>
      <Background />
      <main>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="/skills" element={
              <Suspense fallback={<Loading />}>
                <SkillsPage />
              </Suspense>
            } />
            <Route path="/projects" element={
              <Suspense fallback={<Loading />}>
                <ProjectsPage />
              </Suspense>
            } />
            <Route path="/contact" element={
              <Suspense fallback={<Loading />}>
                <ContactPage />
              </Suspense>
            } />
          </Routes>
        </BrowserRouter>
      </main>
    </>
  );
}

export default App;
