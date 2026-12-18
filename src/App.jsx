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
import FounderProfile from "./pages/FounderProfile";
import Join from "./pages/Join";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import { founders } from "./data";
import socialImageUrl from "../assets/qc-logo-1080.png";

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
    "Meet the four founders of Quantum Crew, their leadership roles and the founding council.",
  ],
  "/join": [
    "Join Us — Quantum Crew",
    "Express interest in joining a multidisciplinary student-led technology collective.",
  ],
};

function RouteMeta() {
  const location = useLocation();

  useEffect(() => {
    const founder = location.pathname.startsWith("/team/")
      ? founders.find(
          (item) => item.slug === location.pathname.slice("/team/".length),
        )
      : null;
    const basePath = location.pathname.startsWith("/projects/")
      ? "/projects"
      : location.pathname.startsWith("/events/")
        ? "/events"
        : location.pathname;
    const [title, description] = founder
      ? founder.slug === "suryansh"
        ? [
            "Suryansh | CRDO — Quantum Crew",
            "Meet Suryansh, Chief Research & Development Officer at Quantum Crew. Explore his research interests, engineering projects, and work in AI and machine learning.",
          ]
        : [
            `${founder.name} — ${founder.designation} | Quantum Crew`,
            `Meet ${founder.name}, ${founder.designation} at Quantum Crew. Explore their responsibilities, skills, projects and vision.`,
          ]
      : metadata[basePath] ||
        ["Quantum Crew", "Independent, student-led technology collective."];
    const routeUrl = `${window.location.origin}/#${location.pathname}`;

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
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", routeUrl);
    document
      .querySelector('meta[property="og:type"]')
      ?.setAttribute("content", founder ? "profile" : "website");
    document
      .querySelector('meta[property="og:image"]')
      ?.setAttribute("content", new URL(socialImageUrl, window.location.href).href);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", routeUrl);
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
          <Route path="/team/:slug" element={<FounderProfile />} />
          <Route path="/join" element={<Join />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
