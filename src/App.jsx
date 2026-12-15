import { useEffect } from "react";
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Divisions from "./pages/Divisions";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Team from "./pages/Team";
import Join from "./pages/Join";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

const metadata = {
  "/": [
    "Quantum Crew — Ideas are only the beginning.",
    "A student-led technology collective turning curiosity into experiments, projects and shared progress.",
  ],
  "/about": [
    "About — Quantum Crew",
    "Learn about Quantum Crew's purpose, vision, mission and working principles.",
  ],
  "/divisions": [
    "Divisions — Quantum Crew",
    "Explore Quantum Labs, Quantum Compete and Quantum Community.",
  ],
  "/projects": [
    "Projects — Quantum Crew",
    "Founder and team project showcases, presented with clear status and source links.",
  ],
  "/events": [
    "Events — Quantum Crew",
    "Hackathon opportunities, technical events and planned internal activities.",
  ],
  "/team": [
    "Team — Quantum Crew",
    "Meet the founding team and see the proposed future team structure.",
  ],
  "/join": [
    "Join Us — Quantum Crew",
    "Express interest in joining a multidisciplinary student-led technology collective.",
  ],
};

function RouteMeta() {
  const location = useLocation();

  useEffect(() => {
    const basePath = location.pathname.startsWith("/projects/")
      ? "/projects"
      : location.pathname.startsWith("/events/")
        ? "/events"
        : location.pathname;
    const [title, description] =
      metadata[basePath] ||
      ["Quantum Crew", "Independent, student-led technology collective."];

    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [location.pathname]);

  return null;
}

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <RouteMeta />
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/divisions" element={<Divisions />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/join" element={<Join />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
