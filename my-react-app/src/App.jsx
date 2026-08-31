import { useState, useEffect } from "react";
import { 
  Terminal, 
  ShoppingCart, 
  Wallet, 
  CheckSquare, 
  Coffee, 
  Mail, 
  ExternalLink
} from "lucide-react";

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.67 5.34-5.21 5.62.41.36.77 1.06.77 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.2.66.79.55A11.03 11.03 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5Z" />
    </svg>
  );
}


const PROJECTS = [
  {
    id: "store",
    tab: "online-store",
    name: "Online Store",
    accent: "#2E7D5B",
    icon: ShoppingCart,
    tagline: "A full storefront, built to actually sell things",
    description:
      "A responsive e-commerce build with product filtering, a persistent cart, and a streamlined checkout flow. Focused on making the path from browse to buy as short as possible.",
    stack: ["React", "Node.js", "paystack", ""],
    file: "store.jsx",

    demoUrl: "https://online-store-zjni.vercel.app/"
  },
  {
    id: "expenses",
    tab: "expense-tracker",
    name: "Expense Tracker",
    accent: "#D9480F",
    icon: Wallet,
    tagline: "Track spending, find savings",
    description:
      "A personal finance app for tracking income and expenses with category breakdowns, monthly reports, and budget alerts. Visualize your spending patterns to identify areas for savings and maintain better control of your finances.",
    stack: ["React", "Charts", "LocalStorage"],
    file: "expenses.jsx",
    demoUrl: "https://expense-tracker-h3wh4mqmd-jriots-projects.vercel.app/"
  },
  {
    id: "todo",
    tab: "todo-list",
    name: "To-Do List",
    accent: "#7048E8",
    icon: CheckSquare,
    tagline: "Small tasks, kept in order",
    description:
      "A task manager with priority levels, due dates, and category tags. Built around quick capture first — adding a task should never take longer than thinking of it.",
    stack: ["React", "LocalStorage API", "CSS Grid"],
    file: "todo.jsx",
    demoUrl: "https://to-do-ejq6.vercel.app/"
  },
  {
    id: "signage",
    tab: "coffee-signage",
    name: "Coffee Signage",
    accent: "#C9820A",
    icon: Coffee,
    tagline: "The menu board that never needs reprinting",
    description:
      "A digital signage screen for a coffee shop counter — live menu, prices, and daily specials, editable from a lightweight admin panel instead of a laminated sheet.",
    stack: ["React", "Node.js", "WebSockets"],
    file: "signage.jsx",
    demoUrl: "https://coffee-signatory-vra5.vercel.app/"
  },
];

const WHOAMI_LINE = "Simon Odhiambo — Web Developer";

function useTypewriter(text, speed = 50, startDelay = 300) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  
  useEffect(() => {
    let i = 0;
    let interval;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setOut(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);
    
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);
  
  return { out, done };
}

function BrowserChrome({ children }) {
  return (
    <div className="w-full max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-black/10 bg-white">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#E7E9EE] border-b border-black/10">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 bg-white rounded-md px-3 py-1 text-xs sm:text-sm text-[#5B6270] font-mono border border-black/5 max-w-xs sm:max-w-sm w-full justify-center">
            <span className="opacity-60">https://</span>
            <span>simonodhiambo.dev</span>
          </div>
        </div>
        <div className="w-14 hidden sm:block" />
      </div>
      {children}
    </div>
  );
}

function TabBar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "about", label: "about", accent: "#14181F" }, 
    ...PROJECTS.map((p) => ({ id: p.id, label: p.tab, accent: p.accent }))
  ];
  
  return (
    <div className="flex overflow-x-auto bg-[#F0F1F4] border-b border-black/10 px-2 pt-2 gap-1 scrollbar-none">
      {tabs.map((t) => {
        const active = activeTab === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`group relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-t-lg font-mono text-xs sm:text-sm whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              active ? "bg-white text-[#14181F]" : "bg-transparent text-[#7A8093] hover:text-[#14181F] hover:bg-white/50"
            }`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: active ? t.accent : "#B7BCC9" }}
            />
            {t.label}
            {active && (
              <span
                className="absolute left-0 right-0 -bottom-px h-[2px]"
                style={{ backgroundColor: t.accent }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

function AboutPane({ setActiveTab }) {
  const { out, done } = useTypewriter(WHOAMI_LINE);
  
  return (
    <div className="px-6 sm:px-10 py-12 sm:py-16 bg-white">
      <div className="font-mono text-xs sm:text-sm text-[#7A8093] mb-3 flex items-center gap-2">
        <Terminal size={14} />
        <span>~/portfolio</span>
      </div>
      <div className="font-mono text-sm sm:text-base text-[#3B5BDB] mb-2">$ whoami</div>
      <h1 className="font-mono text-2xl sm:text-4xl font-semibold text-[#14181F] mb-6 min-h-[1.2em]">
        {out}
        <span className={`inline-block w-[10px] h-[1em] bg-[#14181F] ml-1 align-middle ${done ? "animate-pulse" : ""}`} />
      </h1>
      <p className="text-[#3D4353] text-base sm:text-lg leading-relaxed max-w-xl mb-8">
        I build things for the browser — stores people can check out of, expense trackers that help
        manage finances, lists that keep tasks from slipping, and screens that just work behind a coffee
        counter. Four of those live under the tabs above.
      </p>
      
      <div className="flex flex-wrap gap-3">
        {PROJECTS.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              onClick={() => setActiveTab(p.id)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-black/10 text-sm font-medium text-[#14181F] hover:-translate-y-0.5 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: `${p.accent}14` }}
            >
              <Icon size={16} style={{ color: p.accent }} />
              {p.name}
            </button>
          );
        })}
      </div>

      <div className="mt-12 pt-8 border-t border-black/10 flex flex-wrap gap-6 font-mono text-sm">
        <a href="mailto:simonwilliam7124@gmail.com" className="flex items-center gap-2 text-[#3D4353] hover:text-[#14181F] transition-colors">
          <Mail size={16} /> simonwilliam7124@gmail.com
        </a>
        <a href="https://github.com/simonwilliam7124" className="flex items-center gap-2 text-[#3D4353] hover:text-[#14181F] transition-colors">
          <GithubIcon size={16} /> ://github.com/simonwilliam7124
        </a>
      </div>
    </div>
  );
}

function ProjectPane({ project }) {
  const Icon = project.icon;
  
  return (
    <div className="bg-white px-6 sm:px-10 py-12 sm:py-16">
      <div className="font-mono text-xs sm:text-sm text-[#7A8093] mb-3 flex items-center gap-2">
        <Terminal size={14} />
        <span>~/projects/{project.file}</span>
      </div>
      
      <div className="flex items-start gap-4 mb-4">
        <div 
          className="p-3 rounded-xl border"
          style={{ backgroundColor: `${project.accent}14`, borderColor: `${project.accent}25` }}
        >
          <Icon size={28} style={{ color: project.accent }} />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#14181F] mb-1">
            {project.name}
          </h2>
          <p className="text-sm font-medium" style={{ color: project.accent }}>
            {project.tagline}
          </p>
        </div>
      </div>

      <p className="text-[#3D4353] text-base leading-relaxed max-w-xl mb-8">
        {project.description}
      </p>

      <div className="mb-8">
        <h3 className="font-mono text-xs uppercase tracking-wider text-[#7A8093] mb-3">
          Tech Stack
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span 
              key={tech} 
              className="px-3 py-1 rounded-md bg-[#F0F1F4] text-[#3D4353] font-mono text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-black/10 flex gap-4 font-mono text-sm">
        <a 
          href={project.demoUrl} 
          target={project.demoUrl !== "#" ? "_blank" : "_self"} 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#14181F] hover:text-[#3B5BDB] transition-colors"
        >
          <ExternalLink size={16} />
          View Demo
        </a>
        <a 
          href="#" 
          className="flex items-center gap-2 text-[#14181F] hover:text-[#3B5BDB] transition-colors"
        >
          <GithubIcon size={16} />
          View Code
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("about");
  const activeProject = PROJECTS.find((p) => p.id === activeTab);

  return (
    <div className="min-h-screen bg-[#F5F6F8] py-6 sm:py-8 px-3 sm:px-4">
      <BrowserChrome>
        <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === "about" ? (
          <AboutPane setActiveTab={setActiveTab} />
        ) : (
          <ProjectPane project={activeProject} />
        )}
      </BrowserChrome>
    </div>
  );
}
