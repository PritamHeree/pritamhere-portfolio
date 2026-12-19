import React from "react";

interface PreviewProps {
  slug: string;
  compact?: boolean;
}

/**
 * Pixel-crisp, honest vector/HTML interface previews for public GitHub repositories
 * without live deployed URLs (KhudaLagse?, SchoolPro, Insurance Predictor, Rent Rooftop,
 * The Golden Hour, DSA Assistant). Clearly labeled as REPO UI PREVIEW.
 */
export function ProjectInterfacePreview({ slug, compact = false }: PreviewProps) {
  switch (slug) {
    case "khudalagse-food-ordering":
      return <KhudaLagsePreview compact={compact} />;
    case "schoolpro":
      return <SchoolProPreview compact={compact} />;
    case "insurance-predictor":
      return <InsurancePreview compact={compact} />;
    case "rent-rooftop":
      return <RentRooftopPreview compact={compact} />;
    case "the-golden-hour":
      return <GoldenHourPreview compact={compact} />;
    case "dsa-assistant":
      return <DsaPreview compact={compact} />;
    default:
      return null;
  }
}

function BrowserChrome({
  url,
  badge,
  dark = false,
  children,
}: {
  url: string;
  badge: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex h-full w-full flex-col overflow-hidden select-none ${
        dark ? "bg-[#070709]" : "bg-[#F8FAFC]"
      }`}
    >
      {/* Minimal browser/app window top bar */}
      <div
        className={`flex shrink-0 items-center justify-between gap-2 border-b px-2.5 py-1.5 font-mono text-[8.5px] ${
          dark
            ? "border-[rgba(216,210,211,0.14)] bg-[#111014] text-[#D8D2D3]"
            : "border-[#CBD5E1]/70 bg-[#E9EEF4] text-[#475569]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-1">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B5122B]/85" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ABA3A9]/80" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8D2D3]/80" />
          <span className="ml-1.5 truncate opacity-85">{url}</span>
        </div>
        <span
          className={`shrink-0 rounded-[2px] border px-1.5 py-0.5 text-[7px] font-semibold tracking-wider uppercase ${
            dark
              ? "border-[#B5122B]/45 bg-[#070709] text-[#D32943]"
              : "border-[#0055A5]/25 bg-white text-[#0055A5]"
          }`}
        >
          {badge}
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/**
 * Faithfully modeled after PritamHeree/WebTech_Project:
 * Real header (#0055a5), crimson border accent (#e31837), menu pills, search,
 * BDT (৳) menu cards with Veg badge, and 10s AJAX order status pipeline.
 */
function KhudaLagsePreview({ compact }: { compact: boolean }) {
  const items = [
    {
      name: "Margherita Classic",
      desc: "San Marzano base, fresh mozzarella & basil",
      price: "৳450.00",
      veg: true,
      img: "/images/projects/khudalagse-margherita.jpg",
      alt: "Wood-fired Margherita Classic pizza illustration for KhudaLagse? project preview",
    },
    {
      name: "Truffle Beef Burger",
      desc: "Aged cheddar, caramelized onions & brioche bun",
      price: "৳590.00",
      veg: false,
      img: "/images/projects/khudalagse-burger.jpg",
      alt: "Gourmet truffle beef burger illustration for KhudaLagse? project preview",
    },
    {
      name: "Cheesy Garlic Bread",
      desc: "Toasted herb crust with melted garlic butter",
      price: "৳220.00",
      veg: true,
      img: "/images/projects/khudalagse-garlic-bread.jpg",
      alt: "Baked cheesy garlic bread illustration for KhudaLagse? project preview",
    },
  ];
  const visibleItems = compact ? items.slice(0, 2) : items;

  return (
    <BrowserChrome url="localhost/khudalagse/menu" badge="Repo UI Preview">
      <div className="flex h-full flex-col justify-between bg-[#F8FAFC]">
        <div>
          {/* Actual WebTech_Project header bar */}
          <div
            className={`flex items-center justify-between border-b-[2.5px] border-[#E31837] bg-[#0055A5] text-white ${
              compact ? "px-3 py-1.5" : "px-4 py-2.5"
            }`}
          >
            <div className="leading-tight">
              <div className={`font-extrabold tracking-tight ${compact ? "text-[11px]" : "text-[14px]"}`}>
                KhudaLagse?
              </div>
              <div className={`text-white/80 ${compact ? "text-[6.2px]" : "text-[8px]"}`}>
                Hungry? We’re on our way.
              </div>
            </div>
            <div className={`flex items-center gap-2.5 font-medium text-white/90 ${compact ? "text-[6.8px]" : "text-[9px]"}`}>
              <span className="border-b border-white pb-0.5">Menu</span>
              <span>Orders</span>
              {!compact ? <span>Profile</span> : null}
              <span className="rounded bg-white/15 px-2 py-0.5 font-semibold text-white">
                Cart (2)
              </span>
            </div>
          </div>

          {/* Category pills + Search */}
          <div className={compact ? "space-y-1.5 px-2.5 pt-2" : "space-y-2.5 px-4 pt-3"}>
            {!compact ? (
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="text-[12px] font-extrabold text-[#0055A5]">
                    Explore Our Menu
                  </div>
                  <div className="text-[7.5px] text-[#64748B]">
                    Freshly baked flavors right to your doorstep · PHP 8 MVC + MySQL PDO
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1 text-[7.5px] font-semibold">
                  <span className="rounded-full bg-[#0055A5] px-2 py-0.5 text-white">
                    All Items
                  </span>
                  <span className="rounded-full border border-[#CBD5E1] bg-white px-2 py-0.5 text-[#334155]">
                    Pizzas
                  </span>
                  <span className="rounded-full border border-[#CBD5E1] bg-white px-2 py-0.5 text-[#334155]">
                    Sides
                  </span>
                  <span className="rounded-full border border-[#CBD5E1] bg-white px-2 py-0.5 text-[#334155]">
                    Drinks
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1 text-[6.4px] font-semibold">
                <span className="rounded-full bg-[#0055A5] px-1.5 py-0.5 text-white">
                  All Items
                </span>
                <span className="rounded-full border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[#334155]">
                  Pizzas
                </span>
                <span className="rounded-full border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[#334155]">
                  Sides
                </span>
              </div>
            )}

            <div
              className={`flex items-center justify-between rounded border border-[#CBD5E1] bg-white px-2.5 text-[#64748B] ${
                compact ? "py-1 text-[6.8px]" : "py-1.5 text-[8.5px]"
              }`}
            >
              <span>Search for pizzas, sides, drinks...</span>
              <span className="font-mono text-[7px] font-semibold text-[#0055A5]">
                LIVE FILTER
              </span>
            </div>

            {/* Menu Cards Grid */}
            <div className={`grid ${compact ? "grid-cols-2 gap-1.5" : "grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3"}`}>
              {visibleItems.map((item, idx) => (
                <div
                  key={item.name}
                  className={`overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white shadow-sm ${
                    !compact && idx === 2 ? "hidden sm:block" : ""
                  }`}
                >
                  <div
                    className={`relative flex items-end justify-between overflow-hidden bg-[#1E293B] p-2 ${
                      compact ? "h-14" : "h-28"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                    />
                    {item.veg ? (
                      <span className="relative z-10 rounded bg-[#10B981] px-1.5 py-0.5 text-[6px] font-bold text-white uppercase shadow-sm">
                        Veg
                      </span>
                    ) : (
                      <span className="relative z-10 rounded bg-[#E31837] px-1.5 py-0.5 text-[6px] font-bold text-white uppercase shadow-sm">
                        Chef
                      </span>
                    )}
                  </div>
                  <div className={compact ? "p-1.5" : "p-2.5"}>
                    <div className={`truncate font-bold text-[#0F172A] ${compact ? "text-[6.8px]" : "text-[9.5px]"}`}>
                      {item.name}
                    </div>
                    {!compact ? (
                      <div className="mt-0.5 truncate text-[7px] text-[#64748B]">
                        {item.desc}
                      </div>
                    ) : null}
                    <div className={`flex items-center justify-between ${compact ? "mt-1" : "mt-2"}`}>
                      <span className={`font-extrabold text-[#0055A5] ${compact ? "text-[6.8px]" : "text-[9.5px]"}`}>
                        {item.price}
                      </span>
                      <span className={`rounded bg-[#E31837] font-bold text-white ${compact ? "px-1.5 py-0.5 text-[5.8px]" : "px-2 py-0.5 text-[7.5px]"}`}>
                        Add +
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Live Order Status Polling + MVC Modules Bar */}
        <div className={compact ? "px-2.5 pb-2" : "px-4 pb-3"}>
          <div className="rounded-[5px] border border-[#E2E8F0] bg-white px-2.5 py-1.5 shadow-sm">
            <div className="mb-1 flex items-center justify-between font-mono text-[6.5px] font-semibold text-[#475569]">
              <span>ORDER #1042 · AJAX STATUS POLL (10s)</span>
              <span className="text-[#0284C7]">PREPARING</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 text-[6px] font-bold uppercase">
                <span className="rounded-full bg-[#FEF3C7] px-1.5 py-0.5 text-[#B45309]">
                  Pending
                </span>
                <span className="text-[#94A3B8]">→</span>
                <span className="rounded-full bg-[#E0F2FE] px-1.5 py-0.5 text-[#0369A1] ring-1 ring-[#0284C7]/40">
                  Preparing
                </span>
                <span className="text-[#94A3B8]">→</span>
                <span className="rounded-full bg-[#DBEAFE] px-1.5 py-0.5 text-[#1D4ED8]/70">
                  Out for Delivery
                </span>
                {!compact ? (
                  <>
                    <span className="text-[#94A3B8]">→</span>
                    <span className="rounded-full bg-[#D1FAE5] px-1.5 py-0.5 text-[#047857]/75">
                      Delivered
                    </span>
                  </>
                ) : null}
              </div>
              {!compact ? (
                <span className="hidden font-mono text-[6.5px] text-[#64748B] sm:inline">
                  Auth · Cart · Checkout · Admin Dashboard
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function SchoolProPreview({ compact }: { compact: boolean }) {
  const modules = [
    { label: "Algebra Sets", pct: "w-4/5", color: "#800E20" },
    { label: "Physics Motion", pct: "w-3/5", color: "#ABA3A9" },
    { label: "English Essay", pct: "w-11/12", color: "#B5122B" },
  ];
  return (
    <BrowserChrome url="schoolpro.app/study" badge="Repo UI Preview" dark>
      <div className="flex h-full flex-col justify-between p-3 text-[#EAE5E6]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div>
            <div className="text-[11px] font-bold tracking-tight text-[#EAE5E6]">
              SchoolPro
            </div>
            <div className="font-mono text-[6.5px] text-[#D32943]">
              Adaptive Practice Workspace
            </div>
          </div>
          <span className="rounded border border-[#800E20]/50 bg-[#800E20]/15 px-1.5 py-0.5 font-mono text-[6.2px] text-[#D32943]">
            FOCUS MODE
          </span>
        </div>

        <div className="my-2 grid grid-cols-2 gap-2">
          <div className="rounded border border-white/10 bg-[#211116] p-2">
            <div className="font-mono text-[6px] text-[#ABA3A9]">DAILY CADENCE</div>
            <div className="mt-1 text-[10px] font-semibold text-[#B5122B]">
              Adaptive Drill
            </div>
            <div className="mt-1 flex gap-1">
              {[0.3, 0.55, 0.8, 0.65, 1, 0.9, 0.75].map((h, i) => (
                <div
                  key={i}
                  className="flex h-6 flex-1 items-end rounded-[1px] bg-white/5"
                >
                  <div
                    className="w-full rounded-[1px] bg-[#800E20]"
                    style={{ height: `${h * 100}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded border border-white/10 bg-[#211116] p-2">
            <div className="font-mono text-[6px] text-[#ABA3A9]">STUDY MODULES</div>
            <div className="mt-1.5 space-y-1.5">
              {modules.slice(0, compact ? 2 : 3).map((m) => (
                <div key={m.label}>
                  <div className="text-[6.2px] text-[#D8D2D3]">{m.label}</div>
                  <div className="mt-0.5 h-1.5 w-full rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${m.pct}`}
                      style={{ backgroundColor: m.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded border border-white/10 bg-[#111014] px-2 py-1.5 font-mono text-[6.5px] text-[#ABA3A9]">
          <span>Personalized practice queues</span>
          <span className="text-[#B5122B]">Resume Session →</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

function InsurancePreview({ compact }: { compact: boolean }) {
  return (
    <BrowserChrome url="Insurance.ipynb · Python" badge="Repo UI Preview" dark>
      <div className="flex h-full flex-col justify-between p-3 font-mono text-[#EAE5E6]">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-[7px]">
          <span className="text-[#ABA3A9]">In [4]: model.fit(X_train, y_train)</span>
          <span className="text-[#D32943]">insurance.csv</span>
        </div>

        <div className="my-1.5 grid flex-1 grid-cols-12 gap-2">
          <div className="col-span-7 flex flex-col justify-end rounded border border-white/10 bg-[#111014] p-2">
            <div className="mb-1 text-[6px] text-[#ABA3A9]">
              PREDICTED VS ACTUAL SCATTER
            </div>
            <svg viewBox="0 0 180 76" className="h-full w-full">
              <line x1="12" y1="66" x2="170" y2="66" stroke="#4A3A42" strokeWidth="1" />
              <line x1="12" y1="8" x2="12" y2="66" stroke="#4A3A42" strokeWidth="1" />
              <path
                d="M16 62 L166 14"
                stroke="#B5122B"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              {[
                [24, 57], [38, 52], [46, 56], [62, 46], [76, 40], [92, 37],
                [104, 34], [118, 28], [134, 24], [148, 20], [160, 16],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="2.4"
                  fill="#ABA3A9"
                  fillOpacity="0.9"
                />
              ))}
            </svg>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded border border-white/10 bg-[#111014] p-2 text-[6.2px]">
            <div className="text-[#ABA3A9]">FEATURES</div>
            <div className="space-y-1">
              {(compact
                ? ["age", "bmi", "smoker"]
                : ["age", "bmi", "children", "smoker", "region"]
              ).map((col) => (
                <div
                  key={col}
                  className="flex justify-between border-b border-white/5 pb-0.5 text-[#D8D2D3]"
                >
                  <span>{col}</span>
                  <span className="text-[#B5122B]">attr</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded border border-white/10 bg-[#111014] px-2 py-1 text-[6px] text-[#ABA3A9]">
          Exploratory regression pipeline · pandas · scikit-learn
        </div>
      </div>
    </BrowserChrome>
  );
}

function RentRooftopPreview({ compact }: { compact: boolean }) {
  const listings = [
    { name: "Skyline Deck · Banani", cap: "40 guests", tag: "Open" },
    { name: "Terrace Lounge · Dhanmondi", cap: "25 guests", tag: "Booked" },
    { name: "Cedar Courtyard · Gulshan", cap: "60 guests", tag: "Open" },
  ];
  return (
    <BrowserChrome url="Rooftop.java · Swing OOP GUI" badge="Repo UI Preview" dark>
      <div className="flex h-full flex-col justify-between p-3 text-[#EAE5E6]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div>
            <div className="text-[11px] font-bold">Rent Rooftop</div>
            <div className="font-mono text-[6.2px] text-[#ABA3A9]">
              Java Desktop GUI · package Rooftop/
            </div>
          </div>
          <span className="rounded border border-[#D8D2D3]/30 px-1.5 py-0.5 font-mono text-[6px] text-[#D8D2D3]">
            OOP
          </span>
        </div>

        <div className="my-2 space-y-1.5">
          {listings.slice(0, compact ? 2 : 3).map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded border border-white/10 bg-[#211116] px-2.5 py-1.5"
            >
              <div>
                <div className="text-[7.5px] font-semibold text-[#EAE5E6]">
                  {item.name}
                </div>
                <div className="font-mono text-[6px] text-[#ABA3A9]">
                  Capacity: {item.cap}
                </div>
              </div>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[5.8px] font-bold ${
                  item.tag === "Open"
                    ? "bg-[#800E20]/25 text-[#D32943]"
                    : "bg-[#B5122B]/20 text-[#B5122B]"
                }`}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[6px] text-[#ABA3A9]">
          <span>Event-driven reservation state</span>
          <span className="text-[#D8D2D3]">Java</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

function GoldenHourPreview({ compact }: { compact: boolean }) {
  return (
    <BrowserChrome url="TheGoldenHour.xcodeproj · ocean.mp3" badge="Graphics Preview" dark>
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
        <svg
          viewBox="0 0 640 300"
          className="absolute inset-0 h-full w-full object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="gh-prev-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070709" />
              <stop offset="55%" stopColor="#211116" />
              <stop offset="100%" stopColor="#070709" />
            </linearGradient>
            <radialGradient id="gh-prev-sun" cx="50%" cy="48%" r="42%">
              <stop offset="0%" stopColor="#EAE5E6" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#B5122B" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#070709" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="300" fill="url(#gh-prev-sky)" />
          <circle cx="320" cy="145" r="150" fill="url(#gh-prev-sun)" />
          <circle cx="320" cy="145" r="38" fill="#D32943" />
          <path d="M0 185 Q180 165 340 182 T640 176 L640 300 L0 300 Z" fill="#070709" />
          <ellipse cx="320" cy="198" rx="125" ry="5" fill="#B5122B" fillOpacity="0.45" />
          <ellipse cx="320" cy="214" rx="82" ry="4" fill="#B5122B" fillOpacity="0.3" />
          <path d="M40 226 Q200 218 340 228 T610 224" stroke="#ABA3A9" strokeOpacity="0.5" />
        </svg>

        <div className="relative z-10 p-2.5 font-mono text-[6.5px] text-[#EAE5E6]/85">
          {compact ? "SCENE // SUNSET" : "SCENE VIEWPORT // ATMOSPHERIC LIGHTING"}
        </div>

        <div className="relative z-10 m-2.5 flex items-center gap-2 rounded border border-white/15 bg-[#070709]/85 px-2.5 py-1.5 backdrop-blur-sm">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#B5122B] text-[6px] font-bold text-[#EAE5E6]">
            ▶
          </span>
          <div className="flex flex-1 items-center gap-0.5">
            {[28, 52, 74, 42, 88, 60, 38, 70, 56, 30, 64, 48, 82, 40].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-full bg-[#B5122B]/75"
                style={{ height: `${Math.max(4, h * 0.16)}px` }}
              />
            ))}
          </div>
          <span className="font-mono text-[6px] text-[#D8D2D3]">ocean.mp3</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

function DsaPreview({ compact }: { compact: boolean }) {
  return (
    <BrowserChrome url="DSA.js · Vanilla JavaScript" badge="Repo UI Preview" dark>
      <div className="grid h-full grid-cols-12 gap-2 p-3 font-mono text-[#EAE5E6]">
        <div className="col-span-6 flex flex-col justify-between rounded border border-white/10 bg-[#111014] p-2 text-[6.4px] leading-relaxed">
          <div className="text-[#ABA3A9]">{"// DSA.js"}</div>
          <div className="text-[#D8D2D3]">
            <div>
              <span className="text-[#ABA3A9]">function</span>{" "}
              <span className="text-[#B5122B]">traverse</span>(node) {"{"}
            </div>
            <div className="pl-2">
              <span className="text-[#ABA3A9]">if</span> (!node) return;
            </div>
            {!compact ? (
              <div className="pl-2">traverse(node.left);</div>
            ) : null}
            <div className="pl-2 text-[#D32943]">visit(node.val);</div>
            <div className="pl-2">traverse(node.right);</div>
            <div>{"}"}</div>
          </div>
          <div className="text-[5.8px] text-[#800E20]">0 external dependencies</div>
        </div>

        <div className="col-span-6 flex items-center justify-center rounded border border-white/10 bg-[#111014] p-1">
          <svg viewBox="0 0 140 100" className="h-full w-full">
            <line x1="70" y1="20" x2="36" y2="52" stroke="#ABA3A9" strokeWidth="1.4" />
            <line x1="70" y1="20" x2="104" y2="52" stroke="#ABA3A9" strokeWidth="1.4" />
            <line x1="36" y1="52" x2="18" y2="82" stroke="#800E20" strokeWidth="1.2" />
            <line x1="36" y1="52" x2="54" y2="82" stroke="#800E20" strokeWidth="1.2" />
            <line x1="104" y1="52" x2="86" y2="82" stroke="#800E20" strokeWidth="1.2" />
            <line x1="104" y1="52" x2="122" y2="82" stroke="#800E20" strokeWidth="1.2" />
            {[
              [70, 20, "8", "#B5122B"],
              [36, 52, "4", "#ABA3A9"],
              [104, 52, "12", "#ABA3A9"],
              [18, 82, "2", "#800E20"],
              [54, 82, "6", "#800E20"],
              [86, 82, "10", "#800E20"],
              [122, 82, "14", "#800E20"],
            ].map(([cx, cy, label, stroke]) => (
              <g key={String(label)}>
                <circle
                  cx={Number(cx)}
                  cy={Number(cy)}
                  r="10"
                  fill="#111014"
                  stroke={String(stroke)}
                  strokeWidth="1.5"
                />
                <text
                  x={Number(cx)}
                  y={Number(cy) + 2.6}
                  textAnchor="middle"
                  fontSize="7"
                  fill="#EAE5E6"
                >
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </BrowserChrome>
  );
}
