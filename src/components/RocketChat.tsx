"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Rocket, Sparkles } from "lucide-react";
import { profile, projects } from "@/lib/data";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  isTyping?: boolean;
}

export default function RocketChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hey! I'm Talha's portfolio assistant. Ask me about his skills, projects, certifications, or cybersecurity experience.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLaunched, setIsLaunched] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggestions to guide user
  const suggestions = [
    { label: "🚀 Tell me about Talha", query: "Who is Talha?" },
    { label: "💻 Core Skills", query: "What are his technical skills?" },
    { label: "💼 Top Projects", query: "What projects has he built?" },
    { label: "🔒 Cybersecurity", query: "Tell me about his cybersecurity experience." },
    { label: "📞 Contact Info", query: "How can I contact Talha?" },
  ];

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Trigger rocket send animation
    setIsLaunched(true);
    setTimeout(() => setIsLaunched(false), 1200);

    // Dynamic response generation
    const responseText = generateBotResponse(textToSend);

    // Simulate typing delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: responseText,
        },
      ]);
    }, 1200 + Math.min(1000, responseText.length * 6)); // proportional typing effect
  };

  const generateBotResponse = (query: string): string => {
    const q = query.toLowerCase();

    // Contact queries
    if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("reach") || q.includes("whatsapp")) {
      return `You can reach Talha directly via:
• Email: ${profile.email}
• WhatsApp: 923068888847
• LinkedIn: https://linkedin.com/in/rana-muhammad-talha-majid-25233228b/

Feel free to start a project by clicking "Start a project" in the top bar!`;
    }

    // Projects queries
    if (q.includes("project") || q.includes("build") || q.includes("work") || q.includes("portfolio")) {
      const featured = projects.filter((p) => p.tier === "featured").slice(0, 3);
      const projectList = featured
        .map((p) => `* **${p.name}** (${p.role}): ${p.description}`)
        .join("\n\n");
      return `Talha has built several impressive projects. Here are the top featured ones:\n\n${projectList}\n\nYou can find more details in the Work section of this page!`;
    }

    // Skills queries
    if (q.includes("skill") || q.includes("tech") || q.includes("code") || q.includes("language") || q.includes("framework")) {
      return `Talha has over 3 years of building experience. His main stacks are:
• **Frontend**: React, Next.js, Vite, Tailwind CSS
• **Backend**: Node.js, Express, Django (DRF), PHP
• **Databases**: MongoDB, PostgreSQL, MySQL
• **DevOps & Security**: JWT, Two-Factor Auth (TOTP), Role-Based Access Control, Docker, GitHub Actions
• **Creative**: AI Video Editing (Runway ML, ElevenLabs, Premiere Pro, After Effects) at StreamEdge Digital.`;
    }

    // Cybersecurity queries
    if (q.includes("security") || q.includes("cyber") || q.includes("devsecops") || q.includes("vulnerability")) {
      return `Cybersecurity is one of Talha's core strengths! He builds high-security applications:
• **SpectraOps**: Cybersecurity operations platform with threat monitoring and vulnerability scans.
• **Secure Banking Lab**: Web banking app utilizing JWT tokens, TOTP two-factor authentication, and safe transfers.
• **AI DevSecOps Hub**: AI assistant that automates secure workflows.
He is highly skilled in input sanitization, OWASP Top 10 mitigation, CSRF protections, and secure authentication schemas.`;
    }

    // About/Who is queries
    if (q.includes("who is") || q.includes("about") || q.includes("talha") || q.includes("degree") || q.includes("uet")) {
      return `Talha is a BS Computer Science student at UET Taxila, MERN Full Stack Developer, and AI Video Editor.
Over the past 3 years, he has successfully delivered 15+ remote freelance projects and worked in corporate environments like Capxa and StreamEdge Digital, bridging the gap between high-security web development and high-quality AI media.`;
    }

    // Greetings
    if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("yo")) {
      return "Hello! I'm ready to answer any questions you have about Talha's work, experience, or skills. How can I help you liftoff today? 🚀";
    }

    // Default
    return `BZZT! My thuster engines are firing up! I might not know the exact answer to "${query}", but I can tell you that Talha is an excellent Full Stack developer and AI editor. 

You should ask me about his "projects", "skills", "cybersecurity work" or "how to contact him"! 🚀`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] font-body">
      {/* Floating Chat Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brass-soft to-brass shadow-[0_8px_30px_-6px_rgba(212,175,55,0.6)] cursor-pointer"
            aria-label="Open portfolio assistant"
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Rocket className="h-6 w-6 text-brass-text rotate-45 transition-transform group-hover:rotate-[25deg]" />
            </motion.div>
            <span className="absolute -top-10 right-0 hidden whitespace-nowrap rounded-md bg-sapphire-deep border border-brass/30 px-2 py-1 text-xs text-brass shadow-lg group-hover:block">
              Chat with AI! 🚀
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="relative flex h-[480px] w-[330px] flex-col overflow-hidden rounded-[24px] border border-white/[0.1] bg-sapphire-deep/90 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:w-[360px]"
          >
            {/* Ambient inner glow */}
            <div className="pointer-events-none absolute -top-12 -left-12 h-32 w-32 rounded-full bg-brass/10 blur-xl" />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div>
                <h3 className="flex items-center gap-1.5 font-display text-[1.05rem] font-bold text-white">
                  <span className="bg-gradient-to-r from-[#2dd4bf] to-[#a855f7] bg-clip-text text-transparent">
                    Rocket Chat
                  </span>
                  <Sparkles className="h-4 w-4 text-brass animate-pulse" />
                </h3>
                <p className="text-[0.7rem] text-white/55">Ask me about Talha</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] text-white/60 hover:border-brass/30 hover:bg-white/[0.05] hover:text-white transition-colors"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-[18px] px-4 py-2.5 text-[0.82rem] leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "rounded-tr-[4px] bg-gradient-to-br from-brass-soft to-brass text-brass-text font-medium"
                        : "rounded-tl-[4px] bg-white/[0.05] border border-white/[0.05] text-white/90"
                    }`}
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-[18px] rounded-tl-[4px] bg-white/[0.05] px-4 py-2.5 border border-white/[0.05]">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brass" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brass" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brass" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions Overlay if short messages */}
            {messages.length <= 2 && !isTyping && (
              <div className="px-5 pb-3 flex flex-wrap gap-1.5">
                {suggestions.map((s, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(s.query)}
                    className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[0.68rem] text-white/70 hover:border-brass/35 hover:bg-white/[0.05] hover:text-white transition-all cursor-pointer"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="relative border-t border-white/[0.08] p-3.5 flex items-center gap-2 bg-sapphire-deep/80"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about skills, projects..."
                className="flex-1 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-[0.78rem] text-white placeholder-white/30 outline-none focus:border-brass/40 focus:bg-white/[0.05] transition-all"
              />

              {/* Liftoff / Send button */}
              <div className="relative group/btn">
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#2dd4bf] text-brass-text shadow-[0_4px_15px_-4px_rgba(45,212,191,0.5)] disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all cursor-pointer overflow-visible"
                >
                  <motion.div
                    animate={isLaunched ? { y: -60, x: 60, scale: 1.4, opacity: [1, 0] } : { y: 0, x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  >
                    <Rocket className="h-4 w-4 text-brass-text rotate-45" />
                  </motion.div>
                </button>
                
                {/* Liftoff bubble indicator */}
                <div className="absolute bottom-[50px] right-[-10px] scale-0 opacity-0 group-hover/btn:scale-100 group-hover/btn:opacity-100 flex flex-col items-center transition-all duration-300 pointer-events-none">
                  <span className="whitespace-nowrap rounded bg-slate-900 border border-[#2dd4bf]/40 px-2 py-1 text-[0.66rem] font-bold text-[#2dd4bf] shadow-xl">
                    Liftoff!
                  </span>
                  <div className="h-1.5 w-1.5 rotate-45 bg-slate-900 border-r border-b border-[#2dd4bf]/40 -mt-1" />
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
