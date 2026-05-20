
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sparkles, ShieldCheck, PenLine, Wand2, FileCheck, Gauge, Copy, Home,
  CreditCard, LogIn, Zap, Lock, Check, ArrowRight, Star, UploadCloud,
  UserCircle, Moon, Sun, HelpCircle, BarChart3, FileText, Crown
} from "lucide-react";
import "./styles.css";

function fixGrammar(text) {
  let fixed = text.trim();
  const replacements = [
    [/\bi\b/g, "I"], [/\bu\b/gi, "you"], [/\br\b/gi, "are"],
    [/\bcant\b/gi, "can't"], [/\bdont\b/gi, "don't"], [/\bdidnt\b/gi, "didn't"],
    [/\bim\b/gi, "I'm"], [/\bwanna\b/gi, "want to"], [/\bgonna\b/gi, "going to"],
    [/\bbecuase\b/gi, "because"], [/\balot\b/gi, "a lot"], [/\bno what\b/gi, "know what"],
    [/\bthere lifes\b/gi, "their lives"], [/\bway to much\b/gi, "way too much"],
    [/\bthats\b/gi, "that's"], [/\bpeople goes\b/gi, "people go"],
    [/\bstuff that dont\b/gi, "things that don't"], [/\bteachers be assigning\b/gi, "teachers assign"]
  ];
  replacements.forEach(([pattern, replacement]) => fixed = fixed.replace(pattern, replacement));
  fixed = fixed.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").replace(/([.!?])([A-Za-z])/g, "$1 $2");
  fixed = fixed.replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (match) => match.toUpperCase());
  if (fixed && !/[.!?]$/.test(fixed)) fixed += ".";
  return fixed;
}
function humanize(text) {
  if (!text.trim()) return "";
  return fixGrammar(text).replace(/In conclusion,/gi, "Overall,").replace(/It is important to note that/gi, "One thing to notice is").replace(/This demonstrates/gi, "This shows").replace(/Furthermore,/gi, "Also,").replace(/Therefore,/gi, "So,");
}
function detectScore(text) {
  if (!text.trim()) return null;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const lower = text.toLowerCase();
  let ai = 28;
  if (lower.includes("furthermore")) ai += 13;
  if (lower.includes("therefore")) ai += 10;
  if (lower.includes("in conclusion")) ai += 13;
  if (lower.includes("it is important to note")) ai += 15;
  if (lower.includes("this demonstrates")) ai += 12;
  if (words > 250) ai += 8;
  if (words > 500) ai += 8;
  ai = Math.max(4, Math.min(96, ai));
  return { ai, human: 100 - ai };
}
const tools = {
  humanizer: { title: "Humanizer", subtitle: "Make writing sound smoother, clearer, and more natural.", icon: Wand2, button: "Humanize Text", placeholder: "Paste text you want to make more natural...", action: humanize, type: "text" },
  grammar: { title: "Grammar Check", subtitle: "Fix common grammar, spelling, and wording mistakes.", icon: FileCheck, button: "Fix Grammar", placeholder: "Paste text with grammar mistakes...", action: fixGrammar, type: "text" },
  detector: { title: "AI Detector", subtitle: "Estimate AI vs human writing patterns.", icon: Gauge, button: "Analyze Text", placeholder: "Paste text you want analyzed...", action: detectScore, type: "detector" }
};

function TopMiniBar({ theme, setTheme }) {
  return (
    <div className="top-mini">
      <div className="search-pill">Search tools, docs, or history...</div>
      <div className="top-actions">
        <button className="theme-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
          {theme === "dark" ? "Dark" : "Light"}
        </button>
        <div className="profile-pill"><UserCircle size={19} /> David</div>
      </div>
    </div>
  );
}

function DetectorResult({ result }) {
  if (!result) return <div className="empty-result detector-small">Your AI analysis will show here.</div>;
  return (
    <div className="detector-result detector-small">
      <p className="score-label">AI Probability</p>
      <div className="big-score">{result.ai}%</div>
      <div className="meter"><div className="meter-fill" style={{ width: `${result.ai}%` }} /></div>
      <div className="score-grid">
        <div className="score-card"><span>AI</span><strong>{result.ai}%</strong></div>
        <div className="score-card"><span>Human</span><strong>{result.human}%</strong></div>
      </div>
      <p className="detector-note">Demo estimate only. Real AI detection is not perfect.</p>
    </div>
  );
}

function HomePage({ setActivePage }) {
  return (
    <section className="home-page">
      <div className="demo-showcase">
        <div className="demo-heading">
          <div className="pill"><Sparkles size={15} /> Live product preview</div>
          <h2>Watch the tools work</h2>
          <p>Animated preview of how SneakyWrites AI could look when fully powered.</p>
        </div>

        <div className="demo-grid">
          <div className="demo-card humanizer-demo">
            <div className="demo-card-top">
              <Wand2 size={19} />
              <span>Humanizer</span>
            </div>
            <div className="ai-status ai-status-before"><span>AI Level</span><strong>94%</strong></div>
            <div className="ai-status ai-status-after"><span>AI Level</span><strong>6%</strong></div>
            <div className="demo-text-wrap">
              <p className="demo-text old-text">
                Artificial intelligence has become one of the most influential technologies of the modern era,
                transforming industries ranging from healthcare to entertainment. AI systems can analyze massive
                amounts of data faster than humans, helping doctors detect diseases earlier and businesses make
                better decisions.
              </p>
              <p className="demo-text new-text">
                AI is changing everyday life in major ways, from hospitals to entertainment. It can review huge
                amounts of information quickly, which helps doctors find illnesses sooner and helps businesses
                make smarter choices.
              </p>
              <div className="eraser"></div>
            </div>
          </div>

          <div className="demo-card scanner-demo">
            <div className="demo-card-top">
              <Gauge size={19} />
              <span>AI Detector</span>
            </div>
            <div className="scan-box">
              <p>
                In education, AI tools can assist students with tutoring, writing feedback, and research support.
                However, the rapid growth of AI also raises ethical concerns.
              </p>
              <div className="scan-light"></div>
            </div>
            <div className="detected-pill delayed-detect">94% AI Detected</div>
          </div>

          <div className="demo-card grammar-demo">
            <div className="demo-card-top">
              <FileCheck size={19} />
              <span>Grammar Check</span>
            </div>
            <div className="grammar-clean-box">
              <div className="grammar-line bad-line">
                <span>AI systems often rely on large dataset</span>
                <em>grammar issue</em>
              </div>
              <div className="grammar-arrow">↓</div>
              <div className="grammar-line good-line">
                <span>AI systems often rely on large datasets.</span>
                <em>fixed</em>
              </div>
              <div className="grammar-checkmark">✓</div>
            </div>
          </div>
        </div>
      </div>

      <div className="feature-grid">
        <div className="feature-card"><Wand2 /><h3>Humanizer</h3><p>Make writing sound smoother and less robotic.</p></div>
        <div className="feature-card"><Gauge /><h3>AI Detector</h3><p>Show AI and human probability in a clean score view.</p></div>
        <div className="feature-card"><FileCheck /><h3>Grammar Check</h3><p>Clean up spelling, wording, and sentence mistakes.</p></div>
      </div>

      <footer>© 2026 SneakyWrites AI. Built as a starter SaaS dashboard.</footer>
    </section>
  );
}

function PricingPage() {
  return (
    <section className="simple-page pricing-page">
      <div className="pricing-spot pricing-spot-one"></div>
      <div className="pricing-spot pricing-spot-two"></div>

      <div className="page-heading pricing-heading">
        <div className="pill"><CreditCard size={15} /> Plans built to protect your AI costs</div>
        <h1>Pricing</h1>
        <p>Monthly word limits keep the product affordable while still feeling generous for normal users.</p>
      </div>

      <div className="pricing-grid three">
        <div className="price-card">
          <h2>Free</h2>
          <p className="price">$0<span>/mo</span></p>
          <p>For light use and testing the platform.</p>
          <ul>
            <li><Check size={16} /> 7,500 total words per month</li>
            <li><Check size={16} /> Humanizer included</li>
            <li><Check size={16} /> AI detector included</li>
            <li><Check size={16} /> Grammar check included</li>
            <li><Check size={16} /> 1,000 words per input</li>
          </ul>
          <button className="secondary-btn full">Start free</button>
        </div>

        <div className="price-card featured">
          <div className="popular">Most popular</div>
          <h2>Premium</h2>
          <p className="price">$9.99<span>/mo</span></p>
          <p>For students and writers who need higher monthly usage.</p>
          <ul>
            <li><Check size={16} /> 250,000 total words per month</li>
            <li><Check size={16} /> Humanizer, AI detector, and grammar</li>
            <li><Check size={16} /> Keep phrases feature unlocked</li>
            <li><Check size={16} /> Document uploads</li>
            <li><Check size={16} /> 2,500 words per input</li>
          </ul>
          <button className="primary-btn full">Upgrade to Premium</button>
        </div>

        <div className="price-card">
          <h2>Pro</h2>
          <p className="price">$24.99<span>/mo</span></p>
          <p>For heavy users who want high limits without risking your margins.</p>
          <ul>
            <li><Check size={16} /> 1,500,000 total words per month</li>
            <li><Check size={16} /> Fair-use access across all tools</li>
            <li><Check size={16} /> Priority speed</li>
            <li><Check size={16} /> Keep phrases feature unlocked</li>
            <li><Check size={16} /> 5,000 words per input</li>
          </ul>
          <button className="secondary-btn full">Go Pro</button>
        </div>
      </div>
    </section>
  );
}
function LoginPage() {
  return <section className="simple-page"><div className="login-card"><div className="lock-icon"><Lock size={24} /></div><h1>Login</h1><p>This is a mock login screen. Later, this can connect to real accounts.</p><input placeholder="Email address" /><input placeholder="Password" type="password" /><button className="primary-btn full">Sign in <LogIn size={18} /></button></div></section>;
}
function ToolPage({ activeTool }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const tool = tools[activeTool];
  const Icon = tool.icon;

  useEffect(() => {
    setText("");
    setResult(null);
  }, [activeTool]);

  const wordCount = useMemo(() => {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  }, [text]);

  const isDetector = tool.type === "detector";
  const isHumanizer = activeTool === "humanizer";

  return (
    <section className="workspace fade-in">
      <div className="tool-hero">
        <div className="tool-icon"><Icon size={26} /></div>
        <div>
          <h1>{tool.title}</h1>
          <p>{tool.subtitle}</p>
        </div>
      </div>

      {isDetector ? (
        <div className="editor-grid detector-grid">
          <div className="panel detector-input-panel">
            <div className="panel-top">
              <h2>Your Text</h2>
              <span>{wordCount} words</span>
            </div>

            <textarea
              className="detector-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={tool.placeholder}
            />

            <div className="tool-bottom-row">
              <button className="primary-btn" onClick={() => setResult(tool.action(text))}>
                <Sparkles size={18} />
                {tool.button}
              </button>

              <button className="upload-mini">
                <UploadCloud size={17} />
                Upload document
              </button>
            </div>
          </div>

          <div className="panel detector-output-panel">
            <div className="panel-top">
              <h2>Result</h2>
            </div>
            <DetectorResult result={result} />
          </div>
        </div>
      ) : (
        <div className="single-tool-stack">
          <div className="panel wide-panel">
            <div className="panel-top">
              <h2>Your Text</h2>
              <span>{wordCount} words</span>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={tool.placeholder}
            />

            {isHumanizer && (
              <div className="locked-phrases">
                <div>
                  <h3>Keep these phrases or words</h3>
                  <p>Available with Pro and Unlimited plans.</p>
                </div>
                <div className="locked-input">
                  <Lock size={16} />
                  <input disabled placeholder="Upgrade to unlock this field" />
                </div>
              </div>
            )}

            <div className="tool-bottom-row">
              <button className="primary-btn" onClick={() => setResult(tool.action(text))}>
                <Sparkles size={18} />
                {tool.button}
              </button>

              <button className="upload-mini">
                <UploadCloud size={17} />
                Upload document
              </button>
            </div>
          </div>

          <div className="panel wide-panel result-below">
            <div className="panel-top">
              <h2>Result</h2>
              <button className="copy-btn" onClick={() => navigator.clipboard.writeText(String(result || ""))}>
                <Copy size={15} />
                Copy
              </button>
            </div>
            <pre>{String(result || "Your result will show here.")}</pre>
          </div>
        </div>
      )}
    </section>
  );
}

function FAQPage() {
  return (
    <section className="simple-page faq-page">
      <div className="page-heading">
        <div className="pill"><HelpCircle size={15} /> Questions</div>
        <h1>FAQ</h1>
        <p>Answers for the current MVP and future paid version.</p>
      </div>

      <div className="faq-grid full-faq">
        <div className="faq-card">
          <HelpCircle />
          <h3>Is this real AI yet?</h3>
          <p>Not yet. This is the polished frontend MVP. Real AI can be connected next with an API.</p>
        </div>
        <div className="faq-card">
          <HelpCircle />
          <h3>Can this become paid?</h3>
          <p>Yes. Login, Stripe, usage limits, and subscriptions can be added later.</p>
        </div>
        <div className="faq-card">
          <HelpCircle />
          <h3>Does upload work right now?</h3>
          <p>Not yet. The upload button is currently a visual placeholder for the future document upload feature.</p>
        </div>
        <div className="faq-card">
          <HelpCircle />
          <h3>Are AI detector scores final?</h3>
          <p>No. The detector score is only a demo estimate and should not be treated as proof.</p>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [activePage, setActivePage] = useState("home");
  const [theme, setTheme] = useState("dark");
  const nav = [
    { id: "home", label: "Home", icon: Home }, { id: "humanizer", label: "Humanizer", icon: Wand2 },
    { id: "detector", label: "AI Detector", icon: Gauge }, { id: "grammar", label: "Grammar Check", icon: FileCheck },
    { id: "pricing", label: "Pricing", icon: CreditCard }, { id: "faq", label: "FAQ", icon: HelpCircle }, { id: "login", label: "Login", icon: LogIn }
  ];
  const isTool = ["humanizer", "grammar", "detector"].includes(activePage);
  const showOrbs = activePage === "home";
  return (
    <div className={`app-shell ${theme} ${showOrbs ? "show-orbs" : ""}`}>
      {showOrbs && <><div className="orb orb-one"></div><div className="orb orb-two"></div></>}
      <aside className="sidebar">
        <div className="brand"><div className="logo sw-logo"><PenLine size={22} /></div><div><h2>SneakyWrites AI</h2><p>Writing tools</p></div></div>
        <nav>{nav.map((item) => { const Icon = item.icon; return <button key={item.id} className={activePage === item.id ? "nav-item active" : "nav-item"} onClick={() => setActivePage(item.id)}><Icon size={19} />{item.label}</button>; })}</nav>
        <div className="sidebar-card"><Zap size={22} /><h3>Pro coming soon</h3><p>Real AI, login, subscriptions, and usage limits can be added next.</p></div>
      </aside>
      <main>
        <TopMiniBar theme={theme} setTheme={setTheme} />
        {activePage === "home" && <HomePage setActivePage={setActivePage} />}
        {isTool && <ToolPage activeTool={activePage} />}
        {activePage === "pricing" && <PricingPage />}
        {activePage === "faq" && <FAQPage />}
        {activePage === "login" && <LoginPage />}
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
