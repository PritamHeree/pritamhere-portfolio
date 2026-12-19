"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";

interface DiagramStep {
  label: string;
  sublabel: string;
  detail: string;
}

function getDiagramNodes(project: Project): DiagramStep[] {
  switch (project.slug) {
    case "urochithi-me":
      return [
        {
          label: "UroChithi Client",
          sublabel: "Letters, Boxes & Invites",
          detail:
            "Tactile stationery UI supporting sealed digital letters with wax-seal unboxing, personal letter boxes (/u/handle), and event invitation RSVP previews.",
        },
        {
          label: "Next.js App Router",
          sublabel: "Auth & Dynamic Routes",
          detail:
            "App Router pages (/letters/new, /invitations/new, /auth/login, /auth/signup) with Password and Magic Link sign-in plus QR story card views.",
        },
        {
          label: "Vercel Production",
          sublabel: "urochithi.me · HTTPS/CSP",
          detail:
            "Live production hosting serving urochithi.me over HTTPS with HSTS, strict Content-Security-Policy, and media/YouTube soundtrack permissions.",
        },
      ];
    case "khudalagse-food-ordering":
      return [
        {
          label: "HTML5 / CSS3 / JS",
          sublabel: "10s AJAX Status Poll",
          detail:
            "Interactive storefront views paired with asynchronous 10-second status polling for active customer orders.",
        },
        {
          label: "PHP 8.x MVC",
          sublabel: "Auth & Controllers",
          detail:
            "Native PHP controllers handling routing, role separation, password_hash() authentication, and remember-me tokens.",
        },
        {
          label: "MySQL (PDO)",
          sublabel: "Relational Persistence",
          detail:
            "Prepared SQL queries via PDO storing menus, customer carts, order items, and fulfillment updates.",
        },
      ];
    case "schoolpro":
      return [
        {
          label: "Student Session",
          sublabel: "Practice Interface",
          detail:
            "Distraction-free learner flow designed for daily consistency and secure progress.",
        },
        {
          label: "Adaptive Engine",
          sublabel: "Personalized Routing",
          detail:
            "Practice cadence tuned to individual high-school study routines and topic mastery.",
        },
        {
          label: "Progress Store",
          sublabel: "Routine Tracking",
          detail:
            "Structured persistence supporting recurring study habits and review milestones.",
        },
      ];
    case "insurance-predictor":
      return [
        {
          label: "insurance.csv",
          sublabel: "Tabular Dataset",
          detail:
            "Structured demographic and policy input features loaded directly from CSV into the notebook.",
        },
        {
          label: "Insurance.ipynb",
          sublabel: "EDA & Features",
          detail:
            "Exploratory data inspection, distribution checks, and preprocessing pipeline inside Jupyter Notebook.",
        },
        {
          label: "Regression Model",
          sublabel: "Prediction Study",
          detail:
            "Supervised regression workflow estimating continuous insurance outcomes from tabular signals.",
        },
      ];
    case "rent-rooftop":
      return [
        {
          label: "Java GUI Views",
          sublabel: "Desktop Interface",
          detail:
            "Swing/GUI forms organizing interactive user controls cleanly from core domain objects.",
        },
        {
          label: "OOP Controllers",
          sublabel: "Event Handling",
          detail:
            "Object-oriented event listeners coordinating form validation and view state transitions.",
        },
        {
          label: "Rooftop Domain",
          sublabel: "Modular Classes",
          detail:
            "Encapsulated Java domain classes modeling rental listings and structured application logic.",
        },
      ];
    case "the-golden-hour":
      return [
        {
          label: "Xcode Project",
          sublabel: "Scene Assets",
          detail:
            "Structured native build workspace bundling compiled scene code and visual resources.",
        },
        {
          label: "Graphics Pipeline",
          sublabel: "Lighting & Mood",
          detail:
            "Rendering pass dedicated to warm sunset horizon tones, coastal water framing, and scene depth.",
        },
        {
          label: "ocean.mp3",
          sublabel: "Ambient Audio",
          detail:
            "Synchronized ambient audio stream reinforcing the coastal golden-hour atmosphere.",
        },
      ];
    default:
      return [
        {
          label: "Input Case",
          sublabel: "Algorithmic Problem",
          detail:
            "Structured problem inputs fed directly into browser-executed JavaScript practice routines.",
        },
        {
          label: "DSA.js",
          sublabel: "Vanilla JS Logic",
          detail:
            "Zero-dependency JavaScript module implementing core data structure and algorithm steps.",
        },
        {
          label: "Verified Output",
          sublabel: "Zero Dependencies",
          detail:
            "Immediate deterministic execution output useful for rapid debugging and algorithmic tracing.",
        },
      ];
  }
}

/**
 * Interactive architectural flow diagram built strictly from verified project structure.
 */
export function ProjectArchitectureDiagram({ project }: { project: Project }) {
  const nodes = getDiagramNodes(project);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div className="border border-[rgba(216,210,211,0.16)] bg-[#070709] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#ABA3A9]">
        <span>SYSTEM ARCHITECTURE // {project.slug.toUpperCase()}</span>
        <span className="text-[#D32943]">
          interactive flow · select stage to inspect
        </span>
      </div>

      <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)_36px_minmax(0,1fr)] md:items-center">
        {nodes.map((node, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div key={node.label} className="contents">
              <motion.button
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className={`border p-4 text-left transition-colors ${
                  isActive
                    ? "border-[#B5122B] bg-[#211116]"
                    : "border-[rgba(216,210,211,0.18)] bg-[#111014] hover:border-[#ABA3A9]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#B5122B]">
                  0{idx + 1}
                </span>
                <p className="mt-1 font-mono text-sm font-medium text-[#EAE5E6]">
                  {node.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#ABA3A9]">
                  {node.sublabel}
                </p>
              </motion.button>

              {idx < nodes.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center md:flex"
                >
                  <svg viewBox="0 0 48 16" className="h-4 w-12" fill="none">
                    <line
                      x1="2"
                      y1="8"
                      x2="42"
                      y2="8"
                      stroke="#ABA3A9"
                      strokeOpacity="0.45"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                    {!prefersReducedMotion ? (
                      <motion.circle
                        cx="4"
                        cy="8"
                        r="2"
                        fill="#B5122B"
                        animate={{ cx: [4, 40], opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: idx * 0.45,
                          ease: "easeInOut",
                        }}
                      />
                    ) : null}
                    <path
                      d="M38 4L44 8L38 12"
                      stroke="#B5122B"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-5 border-t border-[rgba(216,210,211,0.12)] pt-4">
        <p className="font-mono text-[11px] text-[#B5122B]">
          STAGE 0{activeIndex + 1} {"//"} {activeNode.label}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#D8D2D3] sm:text-sm">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
