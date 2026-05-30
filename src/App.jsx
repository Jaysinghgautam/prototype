  import { useState, useEffect, useRef } from "react";

const MOCK_COURSES = [
  { id: "1", title: "Advanced React Patterns", progress: 78, icon: "⚛️", color: "#3b82f6", accent: "#60a5fa" },
  { id: "2", title: "System Design & Architecture", progress: 45, icon: "🏗️", color: "#8b5cf6", accent: "#a78bfa" },
  { id: "3", title: "TypeScript Mastery", progress: 91, icon: "🔷", color: "#06b6d4", accent: "#22d3ee" },
  { id: "4", title: "Data Structures & Algorithms", progress: 33, icon: "🧮", color: "#f59e0b", accent: "#fbbf24" },
];

const NAV_ITEMS = [
  { icon: "⊞", label: "Dashboard", id: "dashboard" },
  { icon: "📚", label: "Courses", id: "courses" },
  { icon: "📊", label: "Analytics", id: "analytics" },
  { icon: "🏆", label: "Achievements", id: "achievements" },
  { icon: "⚙️", label: "Settings", id: "settings" },
];

const ACTIVITY_DATA = [
  [0,1,2,1,3,2,0],
  [1,3,2,4,3,1,2],
  [2,1,4,3,2,4,3],
  [3,2,1,4,3,2,1],
  [1,4,3,2,4,3,2],
  [2,3,2,1,3,2,4],
  [4,2,3,4,2,1,3],
  [1,3,4,2,3,4,2],
  [3,4,2,3,1,4,3],
  [2,1,3,4,2,3,1],
  [4,3,1,2,4,3,2],
  [3,2,4,1,3,2,4],
];

function useAnimateIn(delay = 0) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return visible;
}

function AnimatedProgressBar({ value, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 600);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div style={{
      background: "rgba(255,255,255,0.07)",
      borderRadius: 99,
      height: 6,
      overflow: "hidden",
      marginTop: 12,
    }}>
      <div style={{
        height: "100%",
        width: `${width}%`,
        background: `linear-gradient(90deg, ${color}, ${color}cc)`,
        borderRadius: 99,
        transition: "width 1.1s cubic-bezier(0.34, 1.56, 0.64, 1)",
        boxShadow: `0 0 8px ${color}88`,
      }} />
    </div>
  );
}

function BentoCard({ children, style = {}, delay = 0, className = "" }) {
  const visible = useAnimateIn(delay);
  return (
    <div
      className={className}
      style={{
        background: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 20,
        padding: 24,
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.3s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        cursor: "default",
        ...style,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-3px) scale(1.012)";
        e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
      }}
    >
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 0% 0%, rgba(255,255,255,0.025) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />
      {children}
    </div>
  );
}

function ActivityGrid() {
  const intensityColor = (v) => {
    if (v === 0) return "rgba(255,255,255,0.05)";
    if (v === 1) return "rgba(99,102,241,0.3)";
    if (v === 2) return "rgba(99,102,241,0.5)";
    if (v === 3) return "rgba(99,102,241,0.72)";
    return "rgba(99,102,241,0.95)";
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4, marginTop: 12 }}>
      {ACTIVITY_DATA.map((week, wi) =>
        week.map((day, di) => (
          <div key={`${wi}-${di}`} title={`${day} contributions`} style={{
            width: "100%", aspectRatio: "1/1",
            background: intensityColor(day),
            borderRadius: 3,
            transition: "transform 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.3)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          />
        ))
      )}
    </div>
  );
}

function StreakRing({ value = 14 }) {
  const r = 32, circ = 2 * Math.PI * r;
  const [dash, setDash] = useState(0);
  useEffect(() => { const t = setTimeout(() => setDash((value / 30) * circ), 400); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position: "relative", width: 90, height: 90, flexShrink: 0 }}>
      <svg width="90" height="90" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="45" cy="45" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <circle cx="45" cy="45" r={r} fill="none"
          stroke="url(#streakGrad)" strokeWidth="6"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1.4s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
        />
        <defs>
          <linearGradient id="streakGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{value}</span>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", letterSpacing: "0.05em", marginTop: 2 }}>DAYS</span>
      </div>
    </div>
  );
}

function Sidebar({ collapsed, activeNav, setActiveNav, onToggle }) {
  return (
    <nav style={{
      width: collapsed ? 64 : 220,
      minHeight: "100%",
      background: "rgba(255,255,255,0.025)",
      borderRight: "1px solid rgba(255,255,255,0.07)",
      display: "flex",
      flexDirection: "column",
      padding: "24px 0",
      transition: "width 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
      flexShrink: 0,
      position: "relative",
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between",
        padding: "0 16px", marginBottom: 32,
      }}>
        {!collapsed && (
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, color: "#fff", letterSpacing: "-0.02em" }}>
            learn<span style={{ color: "#6366f1" }}>os</span>
          </span>
        )}
        {collapsed && <span style={{ fontSize: 22 }}>🎓</span>}
        <button onClick={onToggle} style={{
          background: "rgba(255,255,255,0.07)", border: "none", borderRadius: 8,
          width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          color: "rgba(255,255,255,0.6)", fontSize: 14, flexShrink: 0,
          transition: "background 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.13)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.07)"}
        >
          {collapsed ? "›" : "‹"}
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "0 10px", flex: 1 }}>
        {NAV_ITEMS.map(item => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: collapsed ? "10px 0" : "10px 14px",
                justifyContent: collapsed ? "center" : "flex-start",
                borderRadius: 12,
                border: "none",
                background: isActive ? "rgba(99,102,241,0.2)" : "transparent",
                color: isActive ? "#a5b4fc" : "rgba(255,255,255,0.45)",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: isActive ? 600 : 400,
                transition: "all 0.2s",
                width: "100%",
                boxShadow: isActive ? "inset 0 0 0 1px rgba(99,102,241,0.3)" : "none",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = isActive ? "#a5b4fc" : "rgba(255,255,255,0.75)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = isActive ? "rgba(99,102,241,0.2)" : "transparent"; e.currentTarget.style.color = isActive ? "#a5b4fc" : "rgba(255,255,255,0.45)"; }}
            >
              <span style={{ fontSize: 18, lineHeight: 1, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "0 10px", marginTop: "auto" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: collapsed ? "10px 0" : "10px 14px",
          justifyContent: collapsed ? "center" : "flex-start",
          borderRadius: 12,
          background: "rgba(255,255,255,0.04)",
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0,
          }}>A</div>
          {!collapsed && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Alex Chen</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Pro Plan</div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

function CourseCard({ course, delay }) {
  const visible = useAnimateIn(delay);
  return (
    <article style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16,
      padding: 20,
      position: "relative",
      overflow: "hidden",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, border-color 0.3s",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-2px) scale(1.01)";
        e.currentTarget.style.boxShadow = `0 12px 40px ${course.color}22`;
        e.currentTarget.style.borderColor = `${course.color}55`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
      }}
    >
      <div style={{
        position: "absolute", top: -20, right: -20,
        width: 80, height: 80,
        background: `radial-gradient(circle, ${course.color}22 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: `${course.color}22`,
          border: `1px solid ${course.color}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
        }}>{course.icon}</div>
        <span style={{
          fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
          color: course.accent,
          background: `${course.color}18`,
          padding: "3px 8px", borderRadius: 6,
        }}>{course.progress}%</span>
      </div>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "#fff", margin: 0, lineHeight: 1.3 }}>{course.title}</h3>
      <AnimatedProgressBar value={course.progress} color={course.color} />
    </article>
  );
}

export default function StudentDashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setCourses(MOCK_COURSES);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'Inter', system-ui, sans-serif",
      color: "#fff",
      position: "relative",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />

      <div style={{
        position: "fixed", inset: 0,
        background: "radial-gradient(ellipse at 20% 20%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(139,92,246,0.06) 0%, transparent 50%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      <Sidebar collapsed={collapsed} activeNav={activeNav} setActiveNav={setActiveNav} onToggle={() => setCollapsed(c => !c)} />

      <main style={{ flex: 1, padding: 28, overflowY: "auto", position: "relative", zIndex: 1 }}>
        <header style={{ marginBottom: 28 }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: "0 0 4px", letterSpacing: "0.02em" }}>{today}</p>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: "-0.03em" }}>
            Welcome back, <span style={{ background: "linear-gradient(90deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Alex</span> 👋
          </h1>
        </header>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
          marginBottom: 16,
        }}>
          <BentoCard delay={100} style={{ gridColumn: "span 2" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
              <StreakRing value={14} />
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", color: "#f59e0b", marginBottom: 6 }}>🔥 LEARNING STREAK</div>
                <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>14 Days Strong</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>Keep going — you're on fire! Next milestone at 21 days.</div>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[{ label: "Hours Today", val: "2.4h" }, { label: "XP Earned", val: "340" }, { label: "Rank", val: "#12" }].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: "#a5b4fc", fontFamily: "'Space Grotesk', sans-serif" }}>{s.val}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          <BentoCard delay={200}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>QUICK RESUME</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 8 }}>Advanced React Patterns</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 16 }}>Module 7: Custom Hooks & Context API</div>
            <button style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border: "none", borderRadius: 10, padding: "9px 18px",
              color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer",
              width: "100%", letterSpacing: "0.01em",
              transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >▶ Continue Learning</button>
          </BentoCard>
        </div>

        <section style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.07em", color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>ACTIVE COURSES</h2>
          {loading ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{
                  height: 130, borderRadius: 16, background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  animation: "pulse 1.5s ease-in-out infinite",
                }} />
              ))}
              <style>{`@keyframes pulse { 0%,100%{opacity:0.4} 50%{opacity:0.8} }`}</style>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {courses.map((c, i) => <CourseCard key={c.id} course={c} delay={i * 100} />)}
            </div>
          )}
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          <BentoCard delay={700} style={{ gridColumn: "span 2" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600, margin: 0 }}>Activity</h2>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Last 84 days</span>
            </div>
            <ActivityGrid />
            <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 12, justifyContent: "flex-end" }}>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>Less</span>
              {[0, 1, 2, 3, 4].map(v => (
                <div key={v} style={{ width: 10, height: 10, borderRadius: 2, background: v === 0 ? "rgba(255,255,255,0.05)" : `rgba(99,102,241,${0.2 + v * 0.2})` }} />
              ))}
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>More</span>
            </div>
          </BentoCard>

          <BentoCard delay={800}>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Weekly Goal</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[{ label: "Study Sessions", done: 5, total: 7 }, { label: "Exercises", done: 12, total: 20 }, { label: "Quiz Score", done: 84, total: 100 }].map(g => (
                <div key={g.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
                    <span>{g.label}</span><span style={{ color: "#a5b4fc" }}>{g.done}/{g.total}</span>
                  </div>
                  <div style={{ height: 5, background: "rgba(255,255,255,0.07)", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(g.done / g.total) * 100}%`, background: "linear-gradient(90deg, #6366f1, #8b5cf6)", borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </main>
    </div>
  );
}
