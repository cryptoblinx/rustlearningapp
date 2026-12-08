import { Component, type ReactNode, useEffect, useRef } from "react";
import { HashRouter, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Icon, type IconName } from "./components/Icons.tsx";
import { PomodoroChip, PomodoroEngine } from "./components/Pomodoro.tsx";
import { useSyncStatus, SyncBridge } from "./lib/sync.ts";
import Board from "./screens/Board.tsx";
import Lesson from "./screens/Lesson.tsx";
import Map from "./screens/Map.tsx";
import Path from "./screens/Path.tsx";
import Today from "./screens/Today.tsx";

const CRAB = ["(\\(\\", "(-.-)", "o_(\")(\")"].join("\n");

function Wordmark() {
  return (
    <p className="brand">
      <span className="crab" aria-hidden="true">{CRAB}</span>
      <span>Rust desk</span>
    </p>
  );
}

const NAV: { to: string; icon: IconName; label: string }[] = [
  { to: "/", icon: "today", label: "Today" },
  { to: "/path", icon: "path", label: "Path" },
  { to: "/board", icon: "board", label: "Board" },
  { to: "/map", icon: "map", label: "Map" },
];

class ErrorBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state = { error: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return { error: error instanceof Error ? error.message : "This page hit an error." };
  }

  render() {
    if (this.state.error) {
      return <p role="alert">This page hit an error: {this.state.error}</p>;
    }
    return this.props.children;
  }
}

function Frame() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const label = useSyncStatus((state) => state.label);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <nav className="nav" aria-label="Main">
          <Wordmark />
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"}>
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
          <p className="nav-note">The Book, then Grow and Master. Defensive Rust, on a calm desk.</p>
        </nav>
        <div className="main">
          <header className="top">
            <div>
              <Wordmark />
              <p className="sync">{label}</p>
            </div>
            <PomodoroChip />
          </header>
          <main id="main" className="content" tabIndex={-1} ref={main}>
            <ErrorBoundary key={pathname}>
              <Routes>
                <Route path="/" element={<Today />} />
                <Route path="/path" element={<Path />} />
                <Route path="/board" element={<Board />} />
                <Route path="/map" element={<Map />} />
                <Route path="/lesson/:id" element={<Lesson />} />
              </Routes>
            </ErrorBoundary>
          </main>
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <PomodoroEngine />
      <SyncBridge />
      <Frame />
    </HashRouter>
  );
}
