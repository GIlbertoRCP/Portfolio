import { useState, useRef, useEffect } from 'react';

// Pre-seeded client-side Q&A knowledge about Gilberto Romero-Cano (zero backend cold starts)
const PORTFOLIO_DATA = {
  greetings: {
    patterns: ['hi', 'hello', 'hey', 'greetings', 'hola', 'yo'],
    response: "Hi! I can answer questions about Gilberto's projects: Raymarcher, predictive-audit, Automata F1, Spatial Pipeline, WhispNotes, Humanoid Locomotion and more. Pick a quick topic below or type a question."
  },
  about: {
    patterns: ['who are you', 'about gilberto', 'who is gilberto', 'bio', 'background'],
    response: "Gilberto Romero-Cano is a Computer Science student at CU Denver (graduating May 2027). He builds GPU and data-heavy systems and checks whether they actually work: validating against published results, scoring against baselines, and reporting what didn't work."
  },
  skills: {
    patterns: ['skills', 'tech stack', 'languages', 'frameworks', 'technologies', 'tools', 'code'],
    response: "Skills by area:\n\n• GPU: CUDA C++, NVRTC, WebGPU/WGSL, Nsight Compute, RAPIDS\n• ML & evaluation: PyTorch, XGBoost, scikit-learn, Stable-Baselines3, ONNX Runtime\n• Data: Python, pandas, NumPy, SciPy, PyArrow, pyproj, Dask, Kafka, SQL\n• Apps: TypeScript, React, Node.js, FastAPI, Socket.IO, Swift/SwiftUI, Tauri\n• Embedded: C/C++, ESP32, ESP-NOW, MPU6050\n• Tooling: Git, GitHub Actions, Docker, Linux, CMake"
  },
  education: {
    patterns: ['education', 'university', 'college', 'cu denver', 'coursework', 'school', 'study', 'cert', 'nvidia', 'agentic'],
    response: "B.S. in Computer Science at the University of Colorado Denver, expected May 2027. Relevant coursework includes data structures & algorithms, machine learning, software engineering, computer networks, operating systems and databases. He also holds four NVIDIA DLI certificates: Agentic AI with LLMs, RAG Agents with LLMs, Generative AI with Diffusion Models, and Transformer-Based NLP."
  },
  contact: {
    patterns: ['contact', 'email', 'hire', 'resume', 'github', 'reach out', 'social', 'linkedin'],
    response: "Ways to reach Gilberto:\n\n• Email: gilbertorcp712@gmail.com\n• Resume: [Download PDF](/Portfolio/GilbertoRomero-Cano_Resume.pdf)\n• LinkedIn: [linkedin.com/in/gromerocano](https://linkedin.com/in/gromerocano/)\n• GitHub: [github.com/GIlbertoRCP](https://github.com/GIlbertoRCP)"
  },
  raymarcher: {
    patterns: ['raymarcher', 'black hole', 'cuda', 'webgpu', 'gpu', 'relativity', 'kerr', 'schwarzschild', 'geodesic', 'spacetime', 'wormhole', 'autodiff'],
    response: "Raymarcher compiles spacetime metrics (Schwarzschild, Kerr, Reissner–Nordström, Ellis wormhole) into CUDA and WebGPU ray tracers, plus forward-mode AD for live inverse spin/inclination fitting. Physics matches Bardeen (1973) to 10⁻¹⁰, all 14M CUDA/WebGPU pixels agree, and the Kerr kernel hits 10.4 TFLOP/s on an RTX 3070.\n\nDetails: [Raymarcher case study](/Portfolio/projects/raymarcher)"
  },
  audit: {
    patterns: ['audit', 'baseline', 'persistence', 'leakage', 'forecast'],
    response: "predictive-audit checks forecasting results against causal baselines (persistence, moving average, EWMA, seasonal-naive, Ridge AR) and common evaluation leaks. Gilberto ran it on 6 results—including an IEEE ICC 2021 paper and a Microsoft Azure trace—and 5 don't hold up. A prefix-sum rewrite made the block bootstrap 100× faster and cuts null false positives 5–6×.\n\nExplorer: [gilbertorcp.github.io/predictive_audit](https://gilbertorcp.github.io/predictive_audit/)\nDetails: [predictive-audit case study](/Portfolio/projects/predictive-audit)"
  },
  sdn: {
    patterns: ['sdn', 'telemetry', 'kafka', 'self-healing', 'mininet', 'congestion', 'lstm', 'dqn', 'networking', 'autoscale', 'autoscaling', 'hpa'],
    response: "Predictive Activation benchmarks forecast-driven autoscaling against reactive scaling and Kubernetes HPA at equal cost across 12 Azure Functions apps (6,300 simulated weeks): a hybrid GBM + reactive floor cuts bursty SLO violations by 44–99.6%. It grew out of a 4-person Kafka/LSTM/DQN/ONNX INT8 SDN project.\n\nDetails: [Predictive Activation case study](/Portfolio/projects/predictive-sdn)"
  },
  f1: {
    patterns: ['f1', 'oracle', 'formula', 'race', 'fastf1', 'xgboost', 'monte carlo'],
    response: "Automata F1 (formerly F1 Winner Oracle) is a static F1 site with a 3D wireframe car, live OpenF1 telemetry, session replays and a 50,000-run race simulator. At its core are calibrated race-winner odds, frozen before each race in a SHA-256 hash-chained log and scored in public. Across 180 walk-forward races its log loss is 1.24 vs 1.53 for \"pole sitter wins\", and it is 60% top-1 across 5 live scored races.\n\nDetails: [Automata F1 case study](/Portfolio/projects/f1-oracle)"
  },
  spatial: {
    patterns: ['spatial', 'hotspot', 'inaturalist', 'yfcc', 'moran', 'getis', 'hex', 'photo', 'wildlife'],
    response: "Spatial Pipeline finds wildlife and nature photo hotspots in geotagged observations from iNaturalist and YFCC100M. It bins into equal-area EPSG:5070 hexes, counts unique photographers rather than raw uploads, ranks subjects with Moran's I, marks significant local hotspots with Getis-Ord Gi* (FDR-corrected per tag), and computes month and hour-of-day timing lift.\n\nDetails: [Spatial pipeline case study](/Portfolio/projects/spatial-pipeline)"
  },
  whispnotes: {
    patterns: ['whispnotes', 'whisp', 'notes', 'whisper', 'gemma', 'macos', 'swift', 'swiftui', 'transcription', 'speech'],
    response: "WhispNotes is a native macOS SwiftUI note app with offline Apple Speech & whisper.cpp transcription, Apple Intelligence / local Ollama AI assistant, 88-bar waveform player, and a knowledge graph view. Ships as a signed DMG (v1.8.0) through GitHub Releases.\n\nDetails: [WhispNotes case study](/Portfolio/projects/whisp-notes)"
  },
  movies: {
    patterns: ['movie', 'match', 'game', 'guess', 'multiplayer', 'socket'],
    response: "Movie Match is a live multiplayer movie guessing game (in progress). Players race to name a movie from a pixelated poster, still frame, or redacted plot. The server enforces every room and timer with 115 integration tests over real sockets.\n\nDetails: [Movie Match case study](/Portfolio/projects/movie-matcher)"
  },
  rag: {
    patterns: ['rag', 'literature', 'papers', 'chromadb', 'tauri', 'flashcard', 'bm25'],
    response: "The Literature Companion is a local desktop RAG app for papers and codebases. It fuses BM25 and dense retrieval with Reciprocal Rank Fusion and schedules flashcards with SM-2.\n\nDetails: [Literature Companion case study](/Portfolio/projects/literature-companion)"
  },
  locomotion: {
    patterns: ['locomotion', 'mujoco', 'ppo', 'bipedal', 'humanoid', 'reinforcement learning', 'rl'],
    response: "A PPO humanoid trained in MuJoCo (~160M steps) to cross bumps and a ramp using 5 rangefinder rays. Re-checking exposed a playback speed assist in the original demo; a 5M-step fine-tune (v33) now crosses unassisted in 62–72% of runs.\n\nDetails: [Locomotion case study](/Portfolio/projects/motor-control-locomotion)"
  },
  robot: {
    patterns: ['robot', 'bomb', 'embedded', 'esp32', 'esp-now', 'mecanum', 'rover', 'hardware', 'eod'],
    response: "The EOD rover is three ESP32 nodes talking over ESP-NOW: a controller, a Mecanum rover with a 4-DOF claw (an MPU6050 on the claw costs you time if it shakes), and a bomb prop that reports which wires were pulled.\n\nDetails: [EOD rover case study](/Portfolio/projects/bomb-squad-robot)"
  },
  projects: {
    patterns: ['projects', 'portfolio', 'work', 'what did you make', 'applications', 'showcase', 'flagship', 'top'],
    response: "Top 4 flagship projects (matching the resume):\n\n1. Raymarcher — CUDA/WebGPU black-hole compiler & ray tracer (10.4 TFLOP/s)\n2. predictive-audit — forecasting validation & CI gate (5/6 fail, 100× faster CBB)\n3. Automata F1 — 3D telemetry site + calibrated race odds, frozen pre-race (1.24 vs 1.53 log loss)\n4. Spatial Pipeline — wildlife photo hotspots with Moran's I & Getis-Ord Gi*\n\nAsk about any of them for details."
  }
};

const QUICK_PROMPTS = [
  { label: 'Top 4 projects', query: 'top projects' },
  { label: 'Raymarcher GPU', query: 'raymarcher' },
  { label: 'predictive-audit', query: 'audit' },
  { label: 'Certifications', query: 'nvidia certifications' },
  { label: 'Resume & contact', query: 'resume contact' },
];

function getBotResponse(query) {
  const normalizedQuery = query.toLowerCase().trim();
  let bestMatch = null;
  let maxMatches = 0;

  for (const [_, data] of Object.entries(PORTFOLIO_DATA)) {
    let matchCount = 0;
    for (const pattern of data.patterns) {
      if (normalizedQuery.includes(pattern)) {
        matchCount++;
      }
    }
    if (matchCount > maxMatches) {
      maxMatches = matchCount;
      bestMatch = data.response;
    }
  }

  if (!bestMatch || maxMatches === 0) {
    bestMatch = "I don't have a match for that keyword. Try one of the quick buttons below, or ask about Raymarcher, predictive-audit, F1 Oracle, Spatial Pipeline, WhispNotes, skills, certifications, or contact.";
  }

  return bestMatch;
}

function renderMessageContent(content) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const lines = content.split('\n');

  return lines.map((line, lineIdx) => {
    const parts = [];
    let lastIndex = 0;
    linkRegex.lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.substring(lastIndex, match.index));
      }
      parts.push(
        <a
          key={`${lineIdx}-${match.index}`}
          href={match[2]}
          className="text-blue-400 hover:underline font-bold"
          {...(match[2].startsWith('http') || match[2].endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {match[1]}
        </a>
      );
      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < line.length) {
      parts.push(line.substring(lastIndex));
    }

    return (
      <span key={lineIdx}>
        {parts.length > 0 ? parts : line}
        {lineIdx < lines.length - 1 && <br />}
      </span>
    );
  });
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi! Ask me about Gilberto's projects, skills, certifications, or resume. Runs locally in your browser with instant lookup (no server cold starts)." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const submitQuery = (rawQuery, displayLabel) => {
    const trimmed = rawQuery.trim();
    if (!trimmed || isLoading) return;

    setMessages((prev) => [...prev, { role: 'user', content: displayLabel || trimmed }]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const replyText = getBotResponse(trimmed);
      setMessages((prev) => [...prev, { role: 'ai', content: replyText }]);
      setIsLoading(false);
    }, 150);
  };

  const handleSend = (e) => {
    e.preventDefault();
    submitQuery(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-mono text-xs">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#0f1115] border border-slate-850 rounded-none shadow-flat-slate flex flex-col h-[30rem] overflow-hidden transition-all duration-200">
          
          {/* Header */}
          <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-850 flex justify-between items-center text-xs select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-none"></span>
              <h3 className="font-bold text-slate-200 uppercase tracking-wider">Portfolio guide</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="Close portfolio guide"
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3 bg-slate-950/20">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 max-w-[88%] border leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-blue-950/40 border-blue-500/30 text-blue-300 self-end rounded-none shadow-flat-slate-sm'
                    : 'bg-slate-950 border-slate-850 text-slate-300 self-start rounded-none'
                }`}
              >
                {renderMessageContent(msg.content)}
              </div>
            ))}

            {isLoading && (
              <div className="bg-slate-950 text-slate-500 px-3 py-2 border border-slate-850 self-start rounded-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-slate-500 animate-pulse"></span>
                <span>Looking up...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick-Prompt Chips */}
          <div className="px-2.5 py-2 bg-slate-950/80 border-t border-slate-850 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={isLoading}
                onClick={() => submitQuery(chip.query, chip.label)}
                className="px-2 py-1 bg-[#0f1115] hover:bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-slate-300 hover:text-white text-[11px] transition disabled:opacity-50"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-2.5 bg-slate-950 border-t border-slate-850 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a project..."
              className="flex-grow bg-[#0c0d12] text-white text-xs rounded-none px-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 border border-blue-500 text-white px-3 py-2 rounded-none font-bold transition shadow-flat-slate-sm disabled:opacity-50 text-xs uppercase tracking-wider"
            >
              Ask
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#0f1115] border border-slate-800 hover:border-slate-600 text-slate-200 hover:text-white font-mono rounded-none px-4 py-2 text-xs font-medium shadow-flat-slate transition select-none"
          aria-label="Open portfolio guide"
        >
          Ask about my work
        </button>
      )}
    </div>
  );
}
