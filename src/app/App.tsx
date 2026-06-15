import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import {
  UtensilsCrossed, Calendar, ShoppingCart, Star, MapPin, Phone, Mail, Instagram, Facebook, Twitter,
  ChevronRight, Plus, Minus, X, Search, Filter, Clock, Users, Wifi, Wind, Eye, Crown,
  LayoutDashboard, BookOpen, ClipboardList, Receipt, Heart, Settings, LogOut, ChevronDown,
  TrendingUp, DollarSign, Package, AlertCircle, CheckCircle, Loader, Edit, Trash2, Upload,
  ArrowRight, Menu, Bell, User, Home, ChevronLeft, Coffee,
} from "lucide-react";

/* ── fonts ──────────────────────────────────────────────────── */
const serif = { fontFamily: "'Playfair Display', Georgia, serif" };
const body  = { fontFamily: "'Lora', Georgia, serif" };
const mono  = { fontFamily: "'DM Mono', monospace" };

/* ── data ────────────────────────────────────────────────────── */
const DISHES = [
  { id:1, name:"Saffron Risotto", price:28, rating:4.8, cat:"Mains", img:"https://images.unsplash.com/photo-1623428454550-59def1b068a7?w=400&h=300&fit=crop&auto=format", desc:"Aged Parmigiano, wild mushroom, truffle oil" },
  { id:2, name:"Pan-Seared Salmon", price:34, rating:4.9, cat:"Mains", img:"https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?w=400&h=300&fit=crop&auto=format", desc:"Lemon beurre blanc, capers, dill" },
  { id:3, name:"Heirloom Tomato Salad", price:18, rating:4.6, cat:"Starters", img:"https://images.unsplash.com/photo-1616669945251-3e8168f6f89a?w=400&h=300&fit=crop&auto=format", desc:"Burrata, aged balsamic, basil oil" },
  { id:4, name:"Duck Confit", price:42, rating:4.9, cat:"Mains", img:"https://images.unsplash.com/photo-1750943082231-0d84cfabc4dd?w=400&h=300&fit=crop&auto=format", desc:"Cherry gastrique, lentils du Puy" },
  { id:5, name:"Sourdough & Butter", price:9, rating:4.5, cat:"Starters", img:"https://images.unsplash.com/photo-1620124302502-9143f273d860?w=400&h=300&fit=crop&auto=format", desc:"House-cultured butter, Maldon salt" },
  { id:6, name:"Crème Brûlée", price:14, rating:4.7, cat:"Desserts", img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop&auto=format", desc:"Madagascar vanilla, caramelised sugar" },
  { id:7, name:"Charcuterie Board", price:26, rating:4.8, cat:"Starters", img:"https://images.unsplash.com/photo-1769138885103-7d6e2c02fae7?w=400&h=300&fit=crop&auto=format", desc:"Seasonal cured meats, cornichons, mustard" },
  { id:8, name:"Lemon Tart", price:13, rating:4.6, cat:"Desserts", img:"https://images.unsplash.com/photo-1620146344904-097a0002d797?w=400&h=300&fit=crop&auto=format", desc:"Torched meringue, raspberry coulis" },
];

const TABLES = [
  { id:1, seats:2,  status:"available", amenities:["Window"],         section:"A" },
  { id:2, seats:4,  status:"occupied",  amenities:["AC"],              section:"A" },
  { id:3, seats:6,  status:"available", amenities:["AC","Window"],     section:"B" },
  { id:4, seats:8,  status:"reserved",  amenities:["VIP","AC"],        section:"B" },
  { id:5, seats:2,  status:"available", amenities:["Window"],          section:"C" },
  { id:6, seats:4,  status:"available", amenities:["Family","AC"],     section:"C" },
  { id:7, seats:10, status:"occupied",  amenities:["VIP","Family","AC"],section:"D"},
  { id:8, seats:6,  status:"available", amenities:["AC"],              section:"D" },
];

const REVENUE = [
  { month:"Jan",revenue:42000 },{ month:"Feb",revenue:38000 },{ month:"Mar",revenue:51000 },
  { month:"Apr",revenue:47000 },{ month:"May",revenue:63000 },{ month:"Jun",revenue:71000 },
];
const ORDERS_DATA = [
  { day:"Mon",orders:34 },{ day:"Tue",orders:28 },{ day:"Wed",orders:45 },
  { day:"Thu",orders:52 },{ day:"Fri",orders:68 },{ day:"Sat",orders:81 },{ day:"Sun",orders:59 },
];
const PIE_DATA = [
  { name:"Mains",value:45 },{ name:"Starters",value:25 },{ name:"Desserts",value:18 },{ name:"Drinks",value:12 },
];
const PIE_COLORS = ["#C9973A","#7A4F2A","#4A7A5A","#B87333"];

const RESERVATIONS = [
  { id:"R-0041", guest:"Amélie Fontaine",   date:"2026-06-16", time:"19:30", guests:4, table:3, status:"confirmed" },
  { id:"R-0042", guest:"James Whitfield",   date:"2026-06-16", time:"20:00", guests:2, table:1, status:"confirmed" },
  { id:"R-0043", guest:"Priya Nair",        date:"2026-06-17", time:"13:00", guests:6, table:3, status:"pending"   },
  { id:"R-0044", guest:"Carlos Mendez",     date:"2026-06-17", time:"19:00", guests:8, table:4, status:"confirmed" },
  { id:"R-0045", guest:"Sophie Blanchard",  date:"2026-06-18", time:"20:30", guests:2, table:5, status:"cancelled" },
];

const LIVE_ORDERS = [
  { id:"ORD-221", table:3, items:["Saffron Risotto","Heirloom Tomato Salad"], stage:"cooking",   time:"8 min" },
  { id:"ORD-222", table:7, items:["Duck Confit","Crème Brûlée"],              stage:"ready",     time:"Ready" },
  { id:"ORD-223", table:1, items:["Sourdough & Butter","Pan-Seared Salmon"],  stage:"pending",   time:"15 min" },
  { id:"ORD-224", table:5, items:["Charcuterie Board"],                        stage:"delivered", time:"Done"  },
];

/* ── tiny helpers ────────────────────────────────────────────── */
const GoldDivider = () => (
  <div className="flex items-center gap-3 my-1">
    <div className="h-px flex-1 bg-amber-800/20" />
    <div className="w-1.5 h-1.5 rounded-full bg-amber-700/40" />
    <div className="h-px flex-1 bg-amber-800/20" />
  </div>
);

const amenityIcon = (a: string) => {
  if (a === "AC") return <Wind size={12} />;
  if (a === "Window") return <Eye size={12} />;
  if (a === "VIP") return <Crown size={12} />;
  if (a === "Family") return <Users size={12} />;
  if (a === "Wifi") return <Wifi size={12} />;
  return null;
};

const statusColor = (s: string) => ({
  available: "bg-emerald-100 text-emerald-800 border-emerald-200",
  occupied:  "bg-red-100 text-red-800 border-red-200",
  reserved:  "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-800",
  pending:   "bg-amber-100 text-amber-800",
  cancelled: "bg-red-100 text-red-800",
  cooking:   "bg-orange-100 text-orange-800",
  ready:     "bg-emerald-100 text-emerald-800",
  delivered: "bg-stone-100 text-stone-600",
}[s] || "bg-stone-100 text-stone-600");

/* ══════════════════════════════════════════════════════════════
   PAGE COMPONENTS
══════════════════════════════════════════════════════════════ */

/* ── Landing ─────────────────────────────────────────────────── */
function Landing({ nav }: { nav: (p: string) => void }) {
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  return (
    <div className="min-h-screen" style={{ ...body, background: "#F5F0E8" }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ background: "rgba(245,240,232,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(44,26,14,0.08)" }}>
        <span className="text-2xl tracking-tight" style={{ ...serif, color: "#2C1A0E" }}>
          Smart<em>Dine</em>
        </span>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: "#7A6048" }}>
          {["Menu","Reservations","About","Contact"].map(l => (
            <a key={l} href="#" className="hover:text-amber-800 transition-colors duration-200">{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => nav("login")} className="px-4 py-2 text-sm rounded-full border transition-all duration-200 hover:bg-stone-100"
            style={{ borderColor: "rgba(44,26,14,0.2)", color: "#2C1A0E" }}>
            Sign In
          </button>
          <button onClick={() => nav("booking")} className="px-5 py-2 text-sm rounded-full transition-all duration-200 hover:opacity-90"
            style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
            Reserve
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div className="relative h-screen flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1667388969250-1c7220bf3f37?w=1600&h=900&fit=crop&auto=format"
            alt="Restaurant interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(110deg, rgba(44,26,14,0.72) 0%, rgba(44,26,14,0.35) 60%, transparent 100%)" }} />
        </div>
        <div className="relative z-10 px-8 md:px-20 max-w-3xl">
          <p className="text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "#C9973A", ...mono }}>Est. 2019 · Paris, France</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6" style={{ ...serif, color: "#FAF7F2" }}>
            Where Every<br /><em>Meal Becomes</em><br />a Memory
          </h1>
          <p className="text-lg mb-10 leading-relaxed" style={{ color: "rgba(250,247,242,0.75)", ...body }}>
            Reserve your table, discover our seasonal menu, and experience the art of unhurried dining.
          </p>
          <div className="flex gap-4">
            <button onClick={() => nav("booking")} className="flex items-center gap-2 px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
              style={{ background: "#C9973A", color: "#FAF7F2" }}>
              Book a Table <ArrowRight size={16} />
            </button>
            <button onClick={() => nav("order")} className="flex items-center gap-2 px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white/20"
              style={{ background: "rgba(250,247,242,0.12)", color: "#FAF7F2", border: "1px solid rgba(250,247,242,0.3)", backdropFilter: "blur(8px)" }}>
              View Menu
            </button>
          </div>
        </div>
        {/* Booking strip */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6 pb-8 hidden md:block">
          <div className="rounded-2xl p-6 flex items-center gap-4"
            style={{ background: "rgba(250,247,242,0.9)", backdropFilter: "blur(20px)", border: "1px solid rgba(44,26,14,0.1)" }}>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest mb-1" style={{ ...mono, color: "#7A6048" }}>Guests</p>
              <select value={guests} onChange={e => setGuests(e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none cursor-pointer" style={{ color: "#2C1A0E", ...serif }}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n===1?"Guest":"Guests"}</option>)}
              </select>
            </div>
            <div className="w-px h-10" style={{ background: "rgba(44,26,14,0.15)" }} />
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest mb-1" style={{ ...mono, color: "#7A6048" }}>Date</p>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} min="2026-06-15"
                className="w-full bg-transparent text-sm font-medium outline-none" style={{ color: "#2C1A0E", ...serif }} />
            </div>
            <div className="w-px h-10" style={{ background: "rgba(44,26,14,0.15)" }} />
            <div className="flex-1">
              <p className="text-xs uppercase tracking-widest mb-1" style={{ ...mono, color: "#7A6048" }}>Time</p>
              <select value={time} onChange={e => setTime(e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none cursor-pointer" style={{ color: "#2C1A0E", ...serif }}>
                <option value="">Select</option>
                {["12:00","12:30","13:00","18:30","19:00","19:30","20:00","20:30","21:00"].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <button onClick={() => nav("booking")}
              className="px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-90 whitespace-nowrap"
              style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
              Find a Table
            </button>
          </div>
        </div>
      </div>

      {/* FEATURED DISHES */}
      <section className="py-24 px-8 md:px-20">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ ...mono, color: "#C9973A" }}>Seasonal Menu</p>
          <h2 className="text-4xl md:text-5xl" style={{ ...serif, color: "#2C1A0E" }}>Chef's Signature Dishes</h2>
          <GoldDivider />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {DISHES.slice(0,3).map(dish => (
            <div key={dish.id} className="group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)", boxShadow: "0 4px 24px rgba(44,26,14,0.06)" }}>
              <div className="h-56 overflow-hidden bg-stone-200">
                <img src={dish.img} alt={dish.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs tracking-widest uppercase mb-2" style={{ ...mono, color: "#7A6048" }}>{dish.cat}</p>
                <h3 className="text-xl mb-1" style={{ ...serif, color: "#2C1A0E" }}>{dish.name}</h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "#7A6048" }}>{dish.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold" style={{ ...serif, color: "#C9973A" }}>${dish.price}</span>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-amber-500 text-amber-500" />
                    <span className="text-sm font-medium" style={{ color: "#2C1A0E" }}>{dish.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button onClick={() => nav("order")} className="inline-flex items-center gap-2 px-8 py-3 rounded-full border text-sm transition-all duration-200 hover:bg-stone-800 hover:text-stone-50"
            style={{ borderColor: "#2C1A0E", color: "#2C1A0E" }}>
            Explore Full Menu <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-20 px-8 md:px-20" style={{ background: "#EDE4D4" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ ...mono, color: "#C9973A" }}>The Experience</p>
            <h2 className="text-4xl" style={{ ...serif, color: "#2C1A0E" }}>Why Dine With Us</h2>
            <GoldDivider />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <UtensilsCrossed size={28} />, title: "Michelin Trained", desc: "Chef-curated seasonal menus" },
              { icon: <Wine size={28} />, title: "Cellar Selection", desc: "600+ label wine programme" },
              { icon: <Users size={28} />, title: "Private Dining", desc: "Exclusive events & celebrations" },
              { icon: <Star size={28} />, title: "4.9 Rated", desc: "Consistently top-rated in Paris" },
            ].map(a => (
              <div key={a.title} className="text-center p-6 rounded-2xl" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "#2C1A0E", color: "#C9973A" }}>
                  {a.icon}
                </div>
                <h3 className="text-base mb-1" style={{ ...serif, color: "#2C1A0E" }}>{a.title}</h3>
                <p className="text-sm" style={{ color: "#7A6048" }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 px-8 md:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ ...mono, color: "#C9973A" }}>Testimonials</p>
            <h2 className="text-4xl" style={{ ...serif, color: "#2C1A0E" }}>Guests' Words</h2>
            <GoldDivider />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name:"Amélie Fontaine", text:"The saffron risotto was a revelation. Every detail, from the linen to the lighting, felt considered. We will return.", rating:5 },
              { name:"James Whitfield", text:"SmartDine made reserving a table effortless. The duck confit was outstanding — worth every cent.", rating:5 },
              { name:"Priya Nair", text:"A dining experience that rivals anything in Europe. The service is warm, unhurried, and genuinely attentive.", rating:5 },
            ].map(r => (
              <div key={r.name} className="p-8 rounded-2xl" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                <div className="flex gap-0.5 mb-4">
                  {Array(r.rating).fill(0).map((_,i) => (
                    <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6 italic" style={{ color: "#4A3020" }}>"{r.text}"</p>
                <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-8 md:px-20" style={{ background: "#2C1A0E", color: "#EDE4D4" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl mb-4" style={{ ...serif, color: "#FAF7F2" }}>Smart<em>Dine</em></h3>
            <p className="text-sm leading-relaxed" style={{ color: "#C4B49A" }}>Fine dining in the heart of Paris. Reservations open daily 11 am – 10 pm.</p>
          </div>
          {[
            { title:"Navigate", links:["Home","Menu","Reservations","Private Dining","About"] },
            { title:"Policies", links:["Cancellation","Privacy","Terms","Allergen Info"] },
            { title:"Contact", links:["12 Rue de Rivoli, Paris","reservations@smartdine.fr","+33 1 42 96 00 00"] },
          ].map(col => (
            <div key={col.title}>
              <p className="text-xs tracking-[0.25em] uppercase mb-4" style={{ ...mono, color: "#C9973A" }}>{col.title}</p>
              <ul className="space-y-2">
                {col.links.map(l => <li key={l} className="text-sm" style={{ color: "#C4B49A" }}>{l}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "rgba(250,247,242,0.1)" }}>
          <p className="text-xs" style={{ color: "#7A6048", ...mono }}>© 2026 SmartDine. All rights reserved.</p>
          <div className="flex gap-4">
            {[<Instagram size={18}/>,<Facebook size={18}/>,<Twitter size={18}/>].map((icon,i) => (
              <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                style={{ background: "rgba(250,247,242,0.1)", color: "#C4B49A" }}>{icon}</div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── Wine icon (not in lucide set, using a simple SVG) ──────── */
function Wine({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5z"/>
    </svg>
  );
}

/* ── Auth ────────────────────────────────────────────────────── */
function AuthPage({ nav }: { nav: (p: string) => void }) {
  const [mode, setMode] = useState<"login"|"signup">("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen flex" style={{ background: "#F5F0E8" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative overflow-hidden p-14">
        <img src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&h=1200&fit=crop&auto=format"
          alt="Restaurant ambience" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(44,26,14,0.6) 0%, rgba(44,26,14,0.85) 100%)" }} />
        <div className="relative z-10">
          <span className="text-3xl" style={{ ...serif, color: "#FAF7F2" }}>Smart<em>Dine</em></span>
        </div>
        <div className="relative z-10">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#C9973A" }}>The Art of Dining</p>
          <blockquote className="text-3xl font-light leading-snug italic" style={{ ...serif, color: "#FAF7F2" }}>
            "One cannot think well, love well, sleep well, if one has not dined well."
          </blockquote>
          <p className="mt-4 text-sm" style={{ color: "#C4B49A" }}>— Virginia Woolf</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <span className="text-3xl" style={{ ...serif, color: "#2C1A0E" }}>Smart<em>Dine</em></span>
          </div>
          <h1 className="text-3xl mb-2" style={{ ...serif, color: "#2C1A0E" }}>
            {mode === "login" ? "Welcome back" : "Create an account"}
          </h1>
          <p className="text-sm mb-8" style={{ color: "#7A6048" }}>
            {mode === "login" ? "Sign in to manage your reservations." : "Join SmartDine for seamless dining experiences."}
          </p>

          {/* Social */}
          <div className="flex gap-3 mb-8">
            {["Continue with Google","Continue with Apple"].map(l => (
              <button key={l} className="flex-1 py-3 rounded-xl text-xs font-medium border transition-all duration-200 hover:bg-stone-100"
                style={{ borderColor: "rgba(44,26,14,0.15)", color: "#2C1A0E", ...body }}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1" style={{ background: "rgba(44,26,14,0.12)" }} />
            <p className="text-xs" style={{ color: "#7A6048", ...mono }}>or</p>
            <div className="h-px flex-1" style={{ background: "rgba(44,26,14,0.12)" }} />
          </div>

          <div className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Amélie Fontaine"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 transition-all"
                  style={{ background: "#EDE4D4", color: "#2C1A0E", border: "1px solid rgba(44,26,14,0.1)" }} />
              </div>
            )}
            <div>
              <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="amelie@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 transition-all"
                style={{ background: "#EDE4D4", color: "#2C1A0E", border: "1px solid rgba(44,26,14,0.1)" }} />
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Password</label>
              <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 transition-all"
                style={{ background: "#EDE4D4", color: "#2C1A0E", border: "1px solid rgba(44,26,14,0.1)" }} />
            </div>
          </div>

          <button onClick={() => nav("dashboard")}
            className="w-full mt-8 py-4 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-90"
            style={{ background: "#2C1A0E", color: "#F5F0E8", ...serif }}>
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>

          <p className="text-center text-sm mt-6" style={{ color: "#7A6048" }}>
            {mode === "login" ? "New to SmartDine? " : "Already have an account? "}
            <button className="font-medium hover:underline" style={{ color: "#C9973A" }}
              onClick={() => setMode(mode === "login" ? "signup" : "login")}>
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Booking ─────────────────────────────────────────────────── */
function BookingPage({ nav }: { nav: (p: string, data?: unknown) => void }) {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("2026-06-20");
  const [time, setTime] = useState("19:30");
  const [selected, setSelected] = useState<number|null>(null);

  const filtered = TABLES.filter(t => t.seats >= guests);

  return (
    <div className="min-h-screen" style={{ background: "#F5F0E8", ...body }}>
      <PageHeader title="Reserve a Table" subtitle="Choose your preferred setting" nav={nav} back="home" />
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Filters */}
        <div className="rounded-2xl p-6 mb-10 flex flex-wrap gap-6 items-end"
          style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)", boxShadow: "0 4px 20px rgba(44,26,14,0.05)" }}>
          <div className="flex-1 min-w-40">
            <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Guests</label>
            <div className="flex items-center gap-3">
              <button onClick={() => setGuests(g => Math.max(1,g-1))} className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-stone-100"
                style={{ borderColor: "rgba(44,26,14,0.2)" }}><Minus size={14} /></button>
              <span className="text-lg font-medium w-6 text-center" style={{ ...serif, color: "#2C1A0E" }}>{guests}</span>
              <button onClick={() => setGuests(g => Math.min(12,g+1))} className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-stone-100"
                style={{ borderColor: "rgba(44,26,14,0.2)" }}><Plus size={14} /></button>
            </div>
          </div>
          <div className="flex-1 min-w-40">
            <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} min="2026-06-15"
              className="w-full bg-transparent text-sm outline-none" style={{ color: "#2C1A0E" }} />
          </div>
          <div className="flex-1 min-w-40">
            <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Time</label>
            <select value={time} onChange={e => setTime(e.target.value)} className="w-full bg-transparent text-sm outline-none cursor-pointer" style={{ color: "#2C1A0E" }}>
              {["12:00","12:30","13:00","18:30","19:00","19:30","20:00","20:30","21:00"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <button className="px-6 py-3 rounded-xl text-sm font-medium" style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
            Search Tables
          </button>
        </div>

        {/* Section labels */}
        {["A","B","C","D"].map(section => {
          const sectionTables = filtered.filter(t => t.section === section);
          if (!sectionTables.length) return null;
          return (
            <div key={section} className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <p className="text-xs tracking-[0.25em] uppercase" style={{ ...mono, color: "#7A6048" }}>Section {section}</p>
                <div className="h-px flex-1" style={{ background: "rgba(44,26,14,0.1)" }} />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {sectionTables.map(table => (
                  <div key={table.id}
                    onClick={() => table.status === "available" && setSelected(table.id)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 ${table.status !== "available" ? "opacity-60 cursor-not-allowed" : "hover:-translate-y-1 hover:shadow-lg"}`}
                    style={{
                      background: selected === table.id ? "#2C1A0E" : "#FAF7F2",
                      border: selected === table.id ? "2px solid #C9973A" : "1px solid rgba(44,26,14,0.1)",
                      boxShadow: selected === table.id ? "0 8px 32px rgba(44,26,14,0.2)" : "0 2px 12px rgba(44,26,14,0.04)",
                    }}>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-2xl font-bold" style={{ ...serif, color: selected === table.id ? "#C9973A" : "#2C1A0E" }}>
                        T{table.id}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColor(table.status)}`} style={mono}>
                        {table.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mb-3" style={{ color: selected === table.id ? "#C4B49A" : "#7A6048" }}>
                      <Users size={14} />
                      <span className="text-sm">{table.seats} seats</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {table.amenities.map(a => (
                        <span key={a} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
                          style={{ background: selected === table.id ? "rgba(201,151,58,0.2)" : "#EDE4D4", color: selected === table.id ? "#C9973A" : "#7A6048" }}>
                          {amenityIcon(a)} {a}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {selected && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-8 py-4 rounded-2xl shadow-2xl"
            style={{ background: "#2C1A0E", color: "#FAF7F2", backdropFilter: "blur(16px)" }}>
            <span style={body}>Table {selected} selected · {guests} guests · {date} at {time}</span>
            <button onClick={() => nav("tabledetail", { tableId: selected, guests, date, time })}
              className="px-6 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-90"
              style={{ background: "#C9973A", color: "#FAF7F2" }}>
              Continue <ChevronRight size={16} className="inline" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Table Detail ────────────────────────────────────────────── */
function TableDetailPage({ nav, data }: { nav: (p:string, d?:unknown) => void; data: { tableId:number; guests:number; date:string; time:string } }) {
  const table = TABLES.find(t => t.id === (data?.tableId ?? 3)) || TABLES[2];
  return (
    <div className="min-h-screen" style={{ background: "#F5F0E8", ...body }}>
      <PageHeader title={`Table ${table.id} Details`} subtitle="Review your selection" nav={nav} back="booking" />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: preview */}
          <div>
            <div className="rounded-2xl overflow-hidden h-72 mb-6 bg-stone-200">
              <img src="https://images.unsplash.com/photo-1643101570532-88c8ecc07c1f?w=700&h=500&fit=crop&auto=format"
                alt="Table view" className="w-full h-full object-cover" />
            </div>
            {/* Floor map placeholder */}
            <div className="rounded-2xl p-6" style={{ background: "#EDE4D4", border: "1px solid rgba(44,26,14,0.08)" }}>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#7A6048" }}>Restaurant Floor</p>
              <div className="relative h-40 rounded-xl overflow-hidden" style={{ background: "#FAF7F2" }}>
                {TABLES.map(t => (
                  <div key={t.id}
                    className="absolute flex items-center justify-center text-xs font-bold rounded-lg"
                    style={{
                      width:36, height:36,
                      left: `${(t.id * 11) % 75 + 5}%`,
                      top: `${(t.id * 17) % 60 + 10}%`,
                      background: t.id === table.id ? "#C9973A" : t.status === "available" ? "#E0D4BF" : "#D4A89A",
                      color: t.id === table.id ? "#FAF7F2" : "#2C1A0E",
                      ...serif,
                    }}>
                    T{t.id}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: summary */}
          <div className="space-y-5">
            <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
              <h2 className="text-2xl mb-1" style={{ ...serif, color: "#2C1A0E" }}>Table {table.id}</h2>
              <p className="text-sm mb-4" style={{ color: "#7A6048" }}>Section {table.section} · {table.seats} seats capacity</p>
              <GoldDivider />
              <div className="mt-4 space-y-3">
                {[
                  { label:"Guests", value: `${data?.guests ?? 2} guests` },
                  { label:"Date", value: data?.date ?? "2026-06-20" },
                  { label:"Time", value: data?.time ?? "19:30" },
                  { label:"Est. Wait", value: "No wait" },
                ].map(r => (
                  <div key={r.label} className="flex justify-between text-sm">
                    <span style={{ color: "#7A6048" }}>{r.label}</span>
                    <span className="font-medium" style={{ color: "#2C1A0E", ...mono }}>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#7A6048" }}>Amenities</p>
              <div className="flex flex-wrap gap-2">
                {table.amenities.map(a => (
                  <span key={a} className="flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                    style={{ background: "#EDE4D4", color: "#2C1A0E" }}>
                    {amenityIcon(a)} {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-5" style={{ background: "#EDE4D4", border: "1px solid rgba(201,151,58,0.3)" }}>
              <div className="flex items-center gap-2 mb-1">
                <Clock size={16} className="text-amber-700" />
                <p className="text-sm font-medium" style={{ color: "#2C1A0E" }}>Estimated wait time</p>
              </div>
              <p className="text-2xl font-bold" style={{ ...serif, color: "#C9973A" }}>No wait</p>
              <p className="text-xs mt-1" style={{ color: "#7A6048" }}>Table is available at your requested time.</p>
            </div>

            <button onClick={() => nav("dashboard")}
              className="w-full py-4 rounded-2xl text-base font-medium transition-all duration-200 hover:opacity-90"
              style={{ background: "#2C1A0E", color: "#F5F0E8", ...serif }}>
              Confirm Reservation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Food Order ──────────────────────────────────────────────── */
function OrderPage({ nav }: { nav: (p:string, d?:unknown) => void }) {
  const cats = ["All","Starters","Mains","Desserts","Drinks"];
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<{id:number;qty:number}[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = DISHES.filter(d =>
    (cat === "All" || d.cat === cat) &&
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (id:number) => {
    setCart(c => {
      const existing = c.find(i => i.id === id);
      if (existing) return c.map(i => i.id === id ? {...i, qty:i.qty+1} : i);
      return [...c, {id, qty:1}];
    });
  };
  const cartCount = cart.reduce((s,i) => s+i.qty, 0);
  const cartTotal = cart.reduce((s,i) => s + (DISHES.find(d=>d.id===i.id)?.price??0)*i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F5F0E8", ...body }}>
      <PageHeader title="Our Menu" subtitle="Seasonal · Curated · Exceptional" nav={nav} back="home" />
      <div className="flex flex-1 max-w-6xl mx-auto w-full px-6 py-10 gap-8">
        {/* Sidebar */}
        <aside className="hidden md:block w-48 shrink-0">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#7A6048" }}>Categories</p>
          <nav className="space-y-1">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-200"
                style={{
                  background: cat===c ? "#2C1A0E" : "transparent",
                  color: cat===c ? "#FAF7F2" : "#7A6048",
                  fontWeight: cat===c ? 600 : 400,
                  ...serif,
                }}>
                {c}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Search */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.1)" }}>
              <Search size={16} style={{ color: "#7A6048" }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes…"
                className="flex-1 bg-transparent text-sm outline-none" style={{ color: "#2C1A0E" }} />
            </div>
            <div className="flex md:hidden gap-2 overflow-x-auto pb-1">
              {cats.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
                  style={{ background: cat===c ? "#2C1A0E" : "#EDE4D4", color: cat===c ? "#FAF7F2" : "#7A6048" }}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(dish => (
              <div key={dish.id} className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                <div className="h-44 overflow-hidden bg-stone-200">
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ ...mono, color: "#7A6048" }}>{dish.cat}</p>
                  <h3 className="text-base mb-1" style={{ ...serif, color: "#2C1A0E" }}>{dish.name}</h3>
                  <p className="text-xs mb-3 leading-relaxed" style={{ color: "#7A6048" }}>{dish.desc}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-semibold" style={{ ...serif, color: "#C9973A" }}>${dish.price}</span>
                      <span className="flex items-center gap-1 text-xs mt-0.5" style={{ color: "#7A6048" }}>
                        <Star size={11} className="fill-amber-500 text-amber-500" /> {dish.rating}
                      </span>
                    </div>
                    <button onClick={() => addToCart(dish.id)}
                      className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ background: "#2C1A0E", color: "#FAF7F2" }}>
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart button */}
      {cartCount > 0 && (
        <button onClick={() => setCartOpen(true)}
          className="fixed bottom-8 right-8 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl transition-all hover:scale-105"
          style={{ background: "#2C1A0E", color: "#FAF7F2" }}>
          <ShoppingCart size={20} />
          <span style={serif}>{cartCount} items</span>
          <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: "#C9973A" }}>${cartTotal}</span>
        </button>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-sm h-full overflow-y-auto p-6 flex flex-col" style={{ background: "#FAF7F2" }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl" style={{ ...serif, color: "#2C1A0E" }}>Your Order</h2>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#EDE4D4" }}>
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 space-y-4">
              {cart.map(item => {
                const dish = DISHES.find(d => d.id === item.id)!;
                return (
                  <div key={item.id} className="flex items-center gap-3 pb-4 border-b" style={{ borderColor: "rgba(44,26,14,0.08)" }}>
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-stone-200 shrink-0">
                      <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>{dish.name}</p>
                      <p className="text-sm" style={{ color: "#C9973A", ...mono }}>${dish.price * item.qty}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setCart(c => c.map(i => i.id===item.id ? {...i,qty:Math.max(0,i.qty-1)} : i).filter(i=>i.qty>0))}
                        className="w-6 h-6 rounded-full border flex items-center justify-center text-xs" style={{ borderColor: "rgba(44,26,14,0.2)" }}>
                        <Minus size={12} />
                      </button>
                      <span className="text-sm w-4 text-center" style={mono}>{item.qty}</span>
                      <button onClick={() => addToCart(item.id)}
                        className="w-6 h-6 rounded-full border flex items-center justify-center text-xs" style={{ borderColor: "rgba(44,26,14,0.2)" }}>
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 pt-4 border-t" style={{ borderColor: "rgba(44,26,14,0.1)" }}>
              <div className="flex justify-between text-sm mb-2">
                <span style={{ color: "#7A6048" }}>Subtotal</span>
                <span style={{ ...mono, color: "#2C1A0E" }}>${cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm mb-4">
                <span style={{ color: "#7A6048" }}>Tax (8%)</span>
                <span style={{ ...mono, color: "#2C1A0E" }}>${(cartTotal*0.08).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold mb-6">
                <span style={{ ...serif, color: "#2C1A0E" }}>Total</span>
                <span style={{ ...serif, color: "#C9973A" }}>${(cartTotal*1.08).toFixed(2)}</span>
              </div>
              <button onClick={() => { setCartOpen(false); nav("cart", { cart, total: cartTotal }); }}
                className="w-full py-4 rounded-xl text-sm font-medium hover:opacity-90 transition-all"
                style={{ background: "#2C1A0E", color: "#F5F0E8", ...serif }}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Cart/Billing ────────────────────────────────────────────── */
function CartPage({ nav, data }: { nav: (p:string,d?:unknown)=>void; data: { cart:{id:number;qty:number}[]; total:number } }) {
  const [coupon, setCoupon] = useState("");
  const [payMethod, setPayMethod] = useState("card");
  const cart = data?.cart ?? [{id:1,qty:1},{id:3,qty:2},{id:6,qty:1}];
  const subtotal = cart.reduce((s,i) => s + (DISHES.find(d=>d.id===i.id)?.price??0)*i.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen" style={{ background: "#F5F0E8", ...body }}>
      <PageHeader title="Billing & Checkout" subtitle="Review your order" nav={nav} back="order" />
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Items */}
        <div>
          <h2 className="text-xl mb-5" style={{ ...serif, color: "#2C1A0E" }}>Order Summary</h2>
          <div className="rounded-2xl overflow-hidden" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            {cart.map((item,idx) => {
              const dish = DISHES.find(d=>d.id===item.id)!;
              return (
                <div key={item.id} className={`flex items-center gap-4 p-5 ${idx < cart.length-1 ? "border-b" : ""}`}
                  style={{ borderColor: "rgba(44,26,14,0.08)" }}>
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-200 shrink-0">
                    <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>{dish.name}</p>
                    <p className="text-xs" style={{ color: "#7A6048" }}>×{item.qty}</p>
                  </div>
                  <span className="font-medium" style={{ ...mono, color: "#2C1A0E" }}>${dish.price * item.qty}</span>
                </div>
              );
            })}
          </div>

          {/* Coupon */}
          <div className="mt-5 rounded-2xl p-5" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <p className="text-xs tracking-widest uppercase mb-3" style={{ ...mono, color: "#7A6048" }}>Coupon Code</p>
            <div className="flex gap-2">
              <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="DINE20"
                className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none" style={{ background: "#EDE4D4", color: "#2C1A0E" }} />
              <button className="px-4 py-2.5 rounded-xl text-sm font-medium" style={{ background: "#2C1A0E", color: "#F5F0E8" }}>Apply</button>
            </div>
          </div>

          {/* Payment method */}
          <div className="mt-5 rounded-2xl p-5" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#7A6048" }}>Payment Method</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id:"card", label:"Credit Card" },
                { id:"paypal", label:"PayPal" },
                { id:"apple", label:"Apple Pay" },
              ].map(p => (
                <button key={p.id} onClick={() => setPayMethod(p.id)}
                  className="py-3 rounded-xl text-sm font-medium border transition-all"
                  style={{
                    border: payMethod===p.id ? "2px solid #C9973A" : "1px solid rgba(44,26,14,0.12)",
                    background: payMethod===p.id ? "rgba(201,151,58,0.08)" : "transparent",
                    color: "#2C1A0E",
                    ...serif,
                  }}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Invoice */}
        <div>
          <h2 className="text-xl mb-5" style={{ ...serif, color: "#2C1A0E" }}>Invoice</h2>
          <div className="rounded-2xl p-7" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xl font-semibold" style={{ ...serif, color: "#2C1A0E" }}>SmartDine</p>
                <p className="text-xs mt-1" style={{ color: "#7A6048" }}>12 Rue de Rivoli, Paris</p>
              </div>
              <div className="text-right">
                <p className="text-xs" style={{ ...mono, color: "#7A6048" }}>INV-{Math.floor(Math.random()*9000)+1000}</p>
                <p className="text-xs mt-1" style={{ color: "#7A6048" }}>15 June 2026</p>
              </div>
            </div>
            <GoldDivider />
            <div className="space-y-3 my-6">
              {cart.map(item => {
                const dish = DISHES.find(d=>d.id===item.id)!;
                return (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span style={{ color: "#4A3020" }}>{dish.name} ×{item.qty}</span>
                    <span style={{ ...mono, color: "#2C1A0E" }}>${dish.price * item.qty}</span>
                  </div>
                );
              })}
            </div>
            <GoldDivider />
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span style={{ color: "#7A6048" }}>Subtotal</span>
                <span style={{ ...mono }}>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "#7A6048" }}>Tax (8%)</span>
                <span style={{ ...mono }}>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "#7A6048" }}>Service</span>
                <span style={{ ...mono }}>$0.00</span>
              </div>
            </div>
            <div className="flex justify-between items-center mt-5 pt-4 border-t" style={{ borderColor: "rgba(44,26,14,0.1)" }}>
              <span className="text-base font-semibold" style={{ ...serif, color: "#2C1A0E" }}>Total Due</span>
              <span className="text-2xl font-bold" style={{ ...serif, color: "#C9973A" }}>${total.toFixed(2)}</span>
            </div>
            <button onClick={() => nav("dashboard")}
              className="w-full mt-6 py-4 rounded-xl text-sm font-medium hover:opacity-90 transition-all"
              style={{ background: "#2C1A0E", color: "#F5F0E8", ...serif }}>
              Pay ${total.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── User Dashboard ──────────────────────────────────────────── */
function UserDashboard({ nav }: { nav: (p:string) => void }) {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview","reservations","orders","billing","favourites","profile"];

  return (
    <div className="min-h-screen flex" style={{ background: "#F5F0E8", ...body }}>
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 p-6 border-r" style={{ background: "#EDE4D4", borderColor: "rgba(44,26,14,0.08)" }}>
        <div className="mb-10">
          <p className="text-2xl" style={{ ...serif, color: "#2C1A0E" }}>Smart<em>Dine</em></p>
          <p className="text-xs mt-1" style={{ ...mono, color: "#7A6048" }}>Member Dashboard</p>
        </div>
        <div className="flex items-center gap-3 mb-8 p-4 rounded-xl" style={{ background: "#FAF7F2" }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold" style={{ background: "#2C1A0E", color: "#C9973A" }}>AF</div>
          <div>
            <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>Amélie Fontaine</p>
            <p className="text-xs" style={{ color: "#7A6048" }}>Gold Member</p>
          </div>
        </div>
        <nav className="space-y-1 flex-1">
          {[
            { id:"overview",      icon:<LayoutDashboard size={16}/>, label:"Overview" },
            { id:"reservations",  icon:<Calendar size={16}/>,        label:"Reservations" },
            { id:"orders",        icon:<ClipboardList size={16}/>,   label:"Orders" },
            { id:"billing",       icon:<Receipt size={16}/>,         label:"Billing" },
            { id:"favourites",    icon:<Heart size={16}/>,           label:"Favourites" },
            { id:"profile",       icon:<Settings size={16}/>,        label:"Profile" },
          ].map(i => (
            <button key={i.id} onClick={() => setTab(i.id)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200"
              style={{ background: tab===i.id ? "#2C1A0E" : "transparent", color: tab===i.id ? "#FAF7F2" : "#7A6048" }}>
              {i.icon} {i.label}
            </button>
          ))}
        </nav>
        <button onClick={() => nav("home")} className="flex items-center gap-2 text-sm mt-4 px-4 py-2 rounded-xl hover:bg-stone-200 transition-all" style={{ color: "#7A6048" }}>
          <LogOut size={16} /> Sign Out
        </button>
      </aside>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl" style={{ ...serif, color: "#2C1A0E" }}>Good evening, Amélie</h1>
              <p className="text-sm mt-1" style={{ color: "#7A6048" }}>Monday, 15 June 2026</p>
            </div>
            <button onClick={() => nav("booking")} className="px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90" style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
              + New Reservation
            </button>
          </div>

          {tab === "overview" && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label:"Total Visits",    val:"24",    sub:"Since Jan 2025" },
                  { label:"Upcoming",        val:"2",     sub:"Reservations" },
                  { label:"Lifetime Spend",  val:"$2,841",sub:"All time" },
                  { label:"Favourites",      val:"7",     sub:"Saved dishes" },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ ...mono, color: "#7A6048" }}>{s.label}</p>
                    <p className="text-3xl font-bold" style={{ ...serif, color: "#2C1A0E" }}>{s.val}</p>
                    <p className="text-xs mt-1" style={{ color: "#7A6048" }}>{s.sub}</p>
                  </div>
                ))}
              </div>

              {/* Upcoming reservation */}
              <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#7A6048" }}>Next Reservation</p>
                <div className="flex items-center gap-6">
                  <div className="text-center px-6 py-4 rounded-xl" style={{ background: "#EDE4D4" }}>
                    <p className="text-xs uppercase" style={{ ...mono, color: "#7A6048" }}>Jun</p>
                    <p className="text-4xl font-bold" style={{ ...serif, color: "#2C1A0E" }}>16</p>
                    <p className="text-xs" style={{ color: "#7A6048" }}>2026</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-1" style={{ ...serif, color: "#2C1A0E" }}>SmartDine · Table 3</h3>
                    <p className="text-sm mb-2" style={{ color: "#7A6048" }}>4 Guests · Section B · 19:30</p>
                    <span className="text-xs px-3 py-1 rounded-full" style={{ background: "#EDE4D4", color: "#4A7A5A" }}>Confirmed</span>
                  </div>
                  <button className="text-xs px-4 py-2 rounded-xl border hover:bg-red-50" style={{ borderColor: "rgba(155,58,42,0.3)", color: "#9B3A2A" }}>
                    Cancel
                  </button>
                </div>
              </div>

              {/* Favourites preview */}
              <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xs tracking-widest uppercase" style={{ ...mono, color: "#7A6048" }}>Favourite Dishes</p>
                  <button className="text-xs" style={{ color: "#C9973A" }}>Order Now →</button>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {DISHES.slice(0,4).map(d => (
                    <div key={d.id} className="shrink-0 w-36 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(44,26,14,0.08)" }}>
                      <div className="h-24 bg-stone-200">
                        <img src={d.img} alt={d.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-2">
                        <p className="text-xs font-medium truncate" style={{ ...serif, color: "#2C1A0E" }}>{d.name}</p>
                        <p className="text-xs" style={{ color: "#C9973A", ...mono }}>${d.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "reservations" && (
            <div className="rounded-2xl overflow-hidden" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
              <div className="p-6 border-b" style={{ borderColor: "rgba(44,26,14,0.08)" }}>
                <h2 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>My Reservations</h2>
              </div>
              <div className="divide-y" style={{ borderColor: "rgba(44,26,14,0.08)" }}>
                {RESERVATIONS.map(r => (
                  <div key={r.id} className="flex items-center gap-4 p-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#EDE4D4" }}>
                      <Calendar size={18} style={{ color: "#7A6048" }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>Table {r.table} · {r.guests} guests</p>
                      <p className="text-xs" style={{ color: "#7A6048", ...mono }}>{r.date} at {r.time}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${statusColor(r.status)}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="max-w-lg space-y-6">
              <div className="rounded-2xl p-7" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
                <div className="flex items-center gap-5 mb-7">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold" style={{ background: "#2C1A0E", color: "#C9973A", ...serif }}>AF</div>
                  <div>
                    <h2 className="text-2xl" style={{ ...serif, color: "#2C1A0E" }}>Amélie Fontaine</h2>
                    <p className="text-sm" style={{ color: "#7A6048" }}>Gold Member since Jan 2025</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { label:"Email", val:"amelie.fontaine@example.com" },
                    { label:"Phone", val:"+33 6 12 34 56 78" },
                    { label:"Location", val:"Paris, France" },
                    { label:"Dietary", val:"No restrictions" },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-xs tracking-widest uppercase block mb-1" style={{ ...mono, color: "#7A6048" }}>{f.label}</label>
                      <input defaultValue={f.val} className="w-full px-4 py-2.5 rounded-xl text-sm outline-none" style={{ background: "#EDE4D4", color: "#2C1A0E" }} />
                    </div>
                  ))}
                </div>
                <button className="mt-6 px-6 py-3 rounded-xl text-sm font-medium hover:opacity-90" style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {!["overview","reservations","profile"].includes(tab) && (
            <div className="flex items-center justify-center h-64 rounded-2xl" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
              <div className="text-center">
                <p className="text-4xl mb-3">🍽</p>
                <p className="text-lg" style={{ ...serif, color: "#2C1A0E" }}>Coming Soon</p>
                <p className="text-sm mt-1" style={{ color: "#7A6048" }}>This section is being polished.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Admin Dashboard ─────────────────────────────────────────── */
function AdminDashboard({ nav }: { nav: (p:string) => void }) {
  const [activePage, setActivePage] = useState("analytics");

  return (
    <div className="min-h-screen flex" style={{ background: "#F5F0E8", ...body }}>
      {/* Admin Sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 p-6 border-r" style={{ background: "#2C1A0E", borderColor: "rgba(250,247,242,0.08)" }}>
        <div className="mb-8">
          <p className="text-2xl" style={{ ...serif, color: "#FAF7F2" }}>Smart<em>Dine</em></p>
          <p className="text-xs mt-1" style={{ ...mono, color: "#C9973A" }}>Admin Console</p>
        </div>
        <nav className="space-y-1 flex-1">
          {[
            { id:"analytics",  icon:<TrendingUp size={16}/>,    label:"Analytics" },
            { id:"reservations",icon:<Calendar size={16}/>,     label:"Reservations" },
            { id:"tables",     icon:<LayoutDashboard size={16}/>,label:"Tables" },
            { id:"menu",       icon:<BookOpen size={16}/>,      label:"Menu" },
            { id:"orders",     icon:<ClipboardList size={16}/>, label:"Live Orders" },
            { id:"billing",    icon:<DollarSign size={16}/>,    label:"Billing" },
            { id:"users",      icon:<Users size={16}/>,         label:"Users" },
          ].map(i => (
            <button key={i.id} onClick={() => setActivePage(i.id)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200"
              style={{ background: activePage===i.id ? "#C9973A" : "transparent", color: activePage===i.id ? "#FAF7F2" : "rgba(250,247,242,0.6)" }}>
              {i.icon} {i.label}
            </button>
          ))}
        </nav>
        <button onClick={() => nav("home")} className="flex items-center gap-2 text-sm px-4 py-2 rounded-xl transition-all" style={{ color: "rgba(250,247,242,0.5)" }}>
          <LogOut size={16} /> Exit Admin
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-8 py-4 border-b" style={{ background: "rgba(245,240,232,0.9)", backdropFilter: "blur(12px)", borderColor: "rgba(44,26,14,0.08)" }}>
          <h1 className="text-xl font-semibold capitalize" style={{ ...serif, color: "#2C1A0E" }}>{activePage}</h1>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#EDE4D4" }}><Bell size={16} style={{color:"#7A6048"}}/></button>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#2C1A0E", color: "#C9973A" }}>AD</div>
          </div>
        </div>

        <div className="p-8">
          {activePage === "analytics" && <AdminAnalytics />}
          {activePage === "reservations" && <AdminReservations />}
          {activePage === "tables" && <AdminTables />}
          {activePage === "menu" && <AdminMenu />}
          {activePage === "orders" && <AdminOrders />}
          {activePage === "billing" && <AdminBilling />}
          {activePage === "users" && <AdminUsers />}
        </div>
      </div>
    </div>
  );
}

/* Admin sub-pages */
function AdminAnalytics() {
  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:"Revenue MTD",    val:"$71,240",  delta:"+12%",  icon:<DollarSign size={20}/> },
          { label:"Reservations",   val:"284",      delta:"+8%",   icon:<Calendar size={20}/> },
          { label:"Avg. Order",     val:"$87.40",   delta:"+5%",   icon:<Receipt size={20}/> },
          { label:"Active Tables",  val:"6 / 8",    delta:"75%",   icon:<LayoutDashboard size={20}/> },
        ].map(k => (
          <div key={k.label} className="rounded-2xl p-5" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <div className="flex justify-between items-start mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#EDE4D4", color: "#C9973A" }}>{k.icon}</div>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(74,122,90,0.1)", color: "#4A7A5A", ...mono }}>{k.delta}</span>
            </div>
            <p className="text-2xl font-bold mb-0.5" style={{ ...serif, color: "#2C1A0E" }}>{k.val}</p>
            <p className="text-xs" style={{ color: "#7A6048" }}>{k.label}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-2 rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
          <p className="text-xs tracking-widest uppercase mb-5" style={{ ...mono, color: "#7A6048" }}>Monthly Revenue</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={REVENUE}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9973A" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C9973A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(44,26,14,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:"#7A6048", fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"#7A6048", fontFamily:"DM Mono" }} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`} />
              <Tooltip contentStyle={{ background:"#FAF7F2", border:"1px solid rgba(44,26,14,0.1)", borderRadius:12, fontFamily:"DM Mono", fontSize:11 }} />
              <Area type="monotone" dataKey="revenue" stroke="#C9973A" strokeWidth={2} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
          <p className="text-xs tracking-widest uppercase mb-4" style={{ ...mono, color: "#7A6048" }}>Orders by Category</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {PIE_DATA.map((_,i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background:"#FAF7F2", border:"1px solid rgba(44,26,14,0.1)", borderRadius:12, fontSize:11, fontFamily:"DM Mono" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {PIE_DATA.map((d,i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span style={{ color: "#7A6048" }}>{d.name}</span>
                </div>
                <span style={{ ...mono, color: "#2C1A0E" }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly orders */}
      <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
        <p className="text-xs tracking-widest uppercase mb-5" style={{ ...mono, color: "#7A6048" }}>Weekly Orders</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={ORDERS_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(44,26,14,0.06)" />
            <XAxis dataKey="day" tick={{ fontSize:11, fill:"#7A6048", fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:11, fill:"#7A6048", fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background:"#FAF7F2", border:"1px solid rgba(44,26,14,0.1)", borderRadius:12, fontSize:11, fontFamily:"DM Mono" }} />
            <Bar dataKey="orders" fill="#C9973A" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AdminReservations() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
      <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: "rgba(44,26,14,0.08)" }}>
        <h2 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>All Reservations</h2>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: "#EDE4D4" }}>
          <Search size={14} style={{ color: "#7A6048" }} />
          <input placeholder="Search guest…" className="bg-transparent text-sm outline-none w-32" style={{ color: "#2C1A0E" }} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b" style={{ borderColor: "rgba(44,26,14,0.06)" }}>
              {["ID","Guest","Date","Time","Guests","Table","Status","Actions"].map(h => (
                <th key={h} className="px-5 py-3 text-left text-xs uppercase tracking-widest" style={{ ...mono, color: "#7A6048" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RESERVATIONS.map((r,idx) => (
              <tr key={r.id} className="border-b hover:bg-stone-50 transition-colors" style={{ borderColor: "rgba(44,26,14,0.05)" }}>
                <td className="px-5 py-4 text-xs" style={{ ...mono, color: "#7A6048" }}>{r.id}</td>
                <td className="px-5 py-4 text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>{r.guest}</td>
                <td className="px-5 py-4 text-xs" style={{ ...mono, color: "#2C1A0E" }}>{r.date}</td>
                <td className="px-5 py-4 text-xs" style={{ ...mono, color: "#2C1A0E" }}>{r.time}</td>
                <td className="px-5 py-4 text-sm">{r.guests}</td>
                <td className="px-5 py-4 text-sm">T{r.table}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs px-3 py-1 rounded-full ${statusColor(r.status)}`}>{r.status}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-stone-100" style={{ border: "1px solid rgba(44,26,14,0.1)" }}><Edit size={12}/></button>
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50" style={{ border: "1px solid rgba(155,58,42,0.2)" }}><Trash2 size={12} style={{color:"#9B3A2A"}}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminTables() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>Table Management</h2>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90"
          style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
          <Plus size={16} /> Add Table
        </button>
      </div>

      {/* Floor layout */}
      <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
        <p className="text-xs tracking-widest uppercase mb-5" style={{ ...mono, color: "#7A6048" }}>Floor Layout</p>
        <div className="relative h-56 rounded-xl" style={{ background: "#EDE4D4" }}>
          {TABLES.map(t => (
            <div key={t.id} className="absolute flex flex-col items-center justify-center rounded-xl cursor-pointer hover:scale-105 transition-transform"
              style={{
                width:64, height:64,
                left:`${(t.id*11)%72+3}%`,
                top:`${(t.id*19)%55+10}%`,
                background: t.status==="available" ? "#FAF7F2" : t.status==="occupied" ? "#D4A89A" : "#F5D5A0",
                border: `2px solid ${t.status==="available" ? "rgba(44,26,14,0.12)" : t.status==="occupied" ? "#9B3A2A" : "#C9973A"}`,
              }}>
              <span className="text-xs font-bold" style={{ ...serif, color: "#2C1A0E" }}>T{t.id}</span>
              <span className="text-xs" style={{ color: "#7A6048" }}>{t.seats}p</span>
            </div>
          ))}
          <div className="absolute bottom-3 right-3 flex gap-3">
            {[{color:"#FAF7F2",label:"Available"},{color:"#D4A89A",label:"Occupied"},{color:"#F5D5A0",label:"Reserved"}].map(l => (
              <div key={l.label} className="flex items-center gap-1.5 text-xs" style={{ color: "#7A6048" }}>
                <div className="w-3 h-3 rounded-sm" style={{ background: l.color, border:"1px solid rgba(44,26,14,0.15)" }}/>
                {l.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {TABLES.map(t => (
          <div key={t.id} className="rounded-2xl p-5" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <div className="flex justify-between items-start mb-3">
              <span className="text-xl font-bold" style={{ ...serif, color: "#2C1A0E" }}>T{t.id}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColor(t.status)}`} style={mono}>{t.status}</span>
            </div>
            <p className="text-xs mb-2" style={{ color: "#7A6048" }}>{t.seats} seats · Sec {t.section}</p>
            <div className="flex flex-wrap gap-1 mb-3">
              {t.amenities.map(a => (
                <span key={a} className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: "#EDE4D4", color: "#7A6048" }}>{a}</span>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-1.5 rounded-lg text-xs border hover:bg-stone-50" style={{ borderColor: "rgba(44,26,14,0.15)", color: "#2C1A0E" }}>Edit</button>
              <button className="flex-1 py-1.5 rounded-lg text-xs border hover:bg-red-50" style={{ borderColor: "rgba(155,58,42,0.2)", color: "#9B3A2A" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-2xl p-7" style={{ background: "#FAF7F2" }}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>Add New Table</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#EDE4D4" }}><X size={16}/></button>
            </div>
            <div className="space-y-4">
              {[["Table Number","e.g. 9"],["Seating Capacity","e.g. 4"],["Section","A, B, C, D"]].map(([label, ph]) => (
                <div key={label}>
                  <label className="text-xs tracking-widest uppercase block mb-1" style={{ ...mono, color: "#7A6048" }}>{label}</label>
                  <input placeholder={ph} className="w-full px-4 py-2.5 rounded-xl text-sm outline-none" style={{ background: "#EDE4D4", color: "#2C1A0E" }} />
                </div>
              ))}
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2" style={{ ...mono, color: "#7A6048" }}>Amenities</label>
                <div className="flex gap-2 flex-wrap">
                  {["AC","Window","VIP","Family","Wifi"].map(a => (
                    <button key={a} className="px-3 py-1.5 rounded-full text-xs border" style={{ borderColor: "rgba(44,26,14,0.15)", color: "#2C1A0E" }}>{a}</button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => setShowModal(false)} className="w-full mt-6 py-3 rounded-xl text-sm font-medium hover:opacity-90" style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
              Save Table
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminMenu() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>Menu Management</h2>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90"
          style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
          <Plus size={16} /> Add Dish
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {DISHES.map(d => (
          <div key={d.id} className="rounded-2xl overflow-hidden" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <div className="h-36 bg-stone-200 relative">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 flex gap-1">
                <button className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "rgba(250,247,242,0.9)" }}><Edit size={11}/></button>
                <button className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "rgba(250,247,242,0.9)" }}><Trash2 size={11} style={{color:"#9B3A2A"}}/></button>
              </div>
            </div>
            <div className="p-3">
              <p className="text-xs" style={{ ...mono, color: "#7A6048" }}>{d.cat}</p>
              <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>{d.name}</p>
              <div className="flex justify-between items-center mt-1">
                <span className="font-bold" style={{ ...mono, color: "#C9973A" }}>${d.price}</span>
                <div className="flex items-center gap-1 text-xs" style={{ color: "#7A6048" }}>
                  <Star size={10} className="fill-amber-500 text-amber-500" /> {d.rating}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-2xl p-7" style={{ background: "#FAF7F2" }}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>Add New Dish</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#EDE4D4" }}><X size={16}/></button>
            </div>
            {/* Upload area */}
            <div className="border-2 border-dashed rounded-xl h-32 flex flex-col items-center justify-center mb-5 cursor-pointer hover:bg-stone-50 transition-all"
              style={{ borderColor: "rgba(44,26,14,0.2)" }}>
              <Upload size={24} style={{ color: "#7A6048" }} />
              <p className="text-sm mt-2" style={{ color: "#7A6048" }}>Upload dish photo</p>
            </div>
            <div className="space-y-4">
              {[["Name","e.g. Truffle Pasta"],["Price","e.g. 32"],["Category","Starters, Mains, Desserts"],["Description","Brief description…"]].map(([label,ph]) => (
                <div key={label}>
                  <label className="text-xs tracking-widest uppercase block mb-1" style={{ ...mono, color: "#7A6048" }}>{label}</label>
                  <input placeholder={ph} className="w-full px-4 py-2.5 rounded-xl text-sm outline-none" style={{ background: "#EDE4D4", color: "#2C1A0E" }} />
                </div>
              ))}
            </div>
            <button onClick={() => setShowModal(false)} className="w-full mt-6 py-3 rounded-xl text-sm font-medium hover:opacity-90" style={{ background: "#2C1A0E", color: "#F5F0E8" }}>
              Save Dish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminOrders() {
  const stages = ["pending","cooking","ready","delivered"];
  return (
    <div className="space-y-6">
      <h2 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>Live Orders</h2>
      {/* Stage columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stages.map(stage => (
          <div key={stage} className="rounded-2xl p-4" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <div className="flex items-center gap-2 mb-4">
              {stage==="pending" && <AlertCircle size={14} className="text-amber-600"/>}
              {stage==="cooking" && <Loader size={14} className="text-orange-600"/>}
              {stage==="ready" && <CheckCircle size={14} className="text-emerald-600"/>}
              {stage==="delivered" && <Package size={14} style={{color:"#7A6048"}}/>}
              <p className="text-xs tracking-widest uppercase font-medium" style={{ ...mono, color: "#7A6048" }}>{stage}</p>
            </div>
            <div className="space-y-3">
              {LIVE_ORDERS.filter(o=>o.stage===stage).map(o => (
                <div key={o.id} className="rounded-xl p-3" style={{ background: "#EDE4D4" }}>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold" style={{ ...mono, color: "#2C1A0E" }}>{o.id}</span>
                    <span className="text-xs" style={{ color: "#7A6048" }}>T{o.table}</span>
                  </div>
                  <div className="space-y-0.5">
                    {o.items.map(i => <p key={i} className="text-xs" style={{ color: "#4A3020" }}>{i}</p>)}
                  </div>
                  <p className="text-xs mt-2 font-medium" style={{ color: "#C9973A", ...mono }}>{o.time}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="rounded-2xl p-6" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
        <p className="text-xs tracking-widest uppercase mb-5" style={{ ...mono, color: "#7A6048" }}>Order Timeline</p>
        <div className="space-y-4">
          {LIVE_ORDERS.map(o => (
            <div key={o.id} className="flex items-center gap-4">
              <span className="text-xs w-20 text-right" style={{ ...mono, color: "#7A6048" }}>{o.id}</span>
              <div className="flex-1 flex items-center gap-1">
                {stages.map((s, si) => {
                  const stageIdx = stages.indexOf(o.stage);
                  return (
                    <div key={s} className="flex-1 h-2 rounded-full transition-all" style={{ background: si<=stageIdx ? "#C9973A" : "#EDE4D4" }} />
                  );
                })}
              </div>
              <span className={`text-xs px-3 py-0.5 rounded-full ${statusColor(o.stage)}`} style={mono}>{o.stage}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminBilling() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label:"Today's Revenue",  val:"$4,280", sub:"23 orders closed" },
          { label:"Pending Invoices", val:"7",       sub:"$912 outstanding" },
          { label:"Avg. Bill Size",   val:"$92.40",  sub:"+$7 vs last week" },
        ].map(k => (
          <div key={k.label} className="rounded-2xl p-5" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
            <p className="text-xs tracking-widest uppercase mb-2" style={{ ...mono, color: "#7A6048" }}>{k.label}</p>
            <p className="text-3xl font-bold" style={{ ...serif, color: "#2C1A0E" }}>{k.val}</p>
            <p className="text-xs mt-1" style={{ color: "#7A6048" }}>{k.sub}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
        <div className="p-5 border-b" style={{ borderColor: "rgba(44,26,14,0.08)" }}>
          <h3 className="text-lg" style={{ ...serif, color: "#2C1A0E" }}>Recent Transactions</h3>
        </div>
        {[
          { id:"INV-9041", guest:"Amélie Fontaine",  amount:"$142.80", method:"Card",   status:"paid" },
          { id:"INV-9042", guest:"James Whitfield",  amount:"$87.60",  method:"Apple",  status:"paid" },
          { id:"INV-9043", guest:"Priya Nair",       amount:"$214.40", method:"Card",   status:"pending" },
          { id:"INV-9044", guest:"Carlos Mendez",    amount:"$326.00", method:"PayPal", status:"paid" },
        ].map(t => (
          <div key={t.id} className="flex items-center gap-4 px-5 py-4 border-b hover:bg-stone-50 transition-colors" style={{ borderColor: "rgba(44,26,14,0.06)" }}>
            <span className="text-xs w-20" style={{ ...mono, color: "#7A6048" }}>{t.id}</span>
            <span className="flex-1 text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>{t.guest}</span>
            <span className="text-xs" style={{ color: "#7A6048" }}>{t.method}</span>
            <span className="font-bold" style={{ ...mono, color: "#2C1A0E" }}>{t.amount}</span>
            <span className={`text-xs px-3 py-0.5 rounded-full ${t.status==="paid" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{t.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminUsers() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl" style={{ ...serif, color: "#2C1A0E" }}>User Management</h2>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: "#EDE4D4" }}>
          <Search size={14} style={{ color: "#7A6048" }} />
          <input placeholder="Search user…" className="bg-transparent text-sm outline-none w-32" style={{ color: "#2C1A0E" }} />
        </div>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ background: "#FAF7F2", border: "1px solid rgba(44,26,14,0.08)" }}>
        {[
          { name:"Amélie Fontaine",  email:"amelie@example.com",  visits:24, spend:"$2,841", tier:"Gold" },
          { name:"James Whitfield",  email:"james@example.com",   visits:11, spend:"$1,200", tier:"Silver" },
          { name:"Priya Nair",       email:"priya@example.com",   visits:6,  spend:"$640",   tier:"Bronze" },
          { name:"Carlos Mendez",    email:"carlos@example.com",  visits:18, spend:"$2,100", tier:"Gold" },
          { name:"Sophie Blanchard", email:"sophie@example.com",  visits:3,  spend:"$290",   tier:"Bronze" },
        ].map((u, idx) => (
          <div key={u.name} className={`flex items-center gap-4 px-5 py-4 ${idx<4?"border-b":""} hover:bg-stone-50 transition-colors`} style={{ borderColor: "rgba(44,26,14,0.06)" }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0" style={{ background: "#2C1A0E", color: "#C9973A", ...serif }}>
              {u.name.split(" ").map(n=>n[0]).join("")}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ ...serif, color: "#2C1A0E" }}>{u.name}</p>
              <p className="text-xs" style={{ color: "#7A6048" }}>{u.email}</p>
            </div>
            <div className="text-right hidden md:block">
              <p className="text-xs" style={{ ...mono, color: "#7A6048" }}>{u.visits} visits</p>
              <p className="text-xs font-medium" style={{ ...mono, color: "#2C1A0E" }}>{u.spend}</p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full" style={{
              background: u.tier==="Gold" ? "rgba(201,151,58,0.15)" : u.tier==="Silver" ? "rgba(148,163,184,0.2)" : "rgba(180,115,51,0.12)",
              color: u.tier==="Gold" ? "#C9973A" : u.tier==="Silver" ? "#64748B" : "#B87333",
            }}>{u.tier}</span>
            <div className="flex gap-2">
              <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-stone-100" style={{ border: "1px solid rgba(44,26,14,0.1)" }}><Edit size={12}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Shared page header ──────────────────────────────────────── */
function PageHeader({ title, subtitle, nav, back }: { title:string; subtitle:string; nav:(p:string)=>void; back:string }) {
  return (
    <div className="sticky top-0 z-30 px-6 py-5 border-b flex items-center gap-4"
      style={{ background: "rgba(245,240,232,0.92)", backdropFilter: "blur(16px)", borderColor: "rgba(44,26,14,0.08)" }}>
      <button onClick={() => nav(back)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-stone-200 transition-all"
        style={{ background: "#EDE4D4" }}>
        <ChevronLeft size={18} style={{ color: "#2C1A0E" }} />
      </button>
      <div>
        <h1 className="text-xl font-semibold" style={{ ...serif, color: "#2C1A0E" }}>{title}</h1>
        <p className="text-xs" style={{ color: "#7A6048" }}>{subtitle}</p>
      </div>
    </div>
  );
}

/* ── Navigation bar (mini, for demo) ─────────────────────────── */
function NavBar({ current, nav }: { current:string; nav:(p:string)=>void }) {
  const pages = [
    { id:"home",      label:"Home",    icon:<Home size={16}/> },
    { id:"login",     label:"Auth",    icon:<User size={16}/> },
    { id:"booking",   label:"Book",    icon:<Calendar size={16}/> },
    { id:"order",     label:"Menu",    icon:<UtensilsCrossed size={16}/> },
    { id:"cart",      label:"Cart",    icon:<ShoppingCart size={16}/> },
    { id:"dashboard", label:"Account", icon:<LayoutDashboard size={16}/> },
    { id:"admin",     label:"Admin",   icon:<Settings size={16}/> },
  ];
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1 px-3 py-2 rounded-2xl shadow-2xl"
      style={{ background: "rgba(44,26,14,0.95)", backdropFilter: "blur(16px)", border: "1px solid rgba(201,151,58,0.2)" }}>
      {pages.map(p => (
        <button key={p.id} onClick={() => nav(p.id)}
          className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-xs transition-all duration-200"
          style={{ background: current===p.id ? "#C9973A" : "transparent", color: current===p.id ? "#FAF7F2" : "rgba(250,247,242,0.5)" }}>
          {p.icon}
          <span style={{ ...mono, fontSize:"9px" }}>{p.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState<unknown>(null);

  const nav = (p: string, data?: unknown) => {
    setPage(p);
    if (data !== undefined) setPageData(data);
  };

  return (
    <div className="size-full" style={{ fontFamily: "'Lora', Georgia, serif" }}>
      <style>{`
        * { scrollbar-width: none; }
        *::-webkit-scrollbar { display: none; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        .page-enter { animation: fadeIn 0.3s ease forwards; }
      `}</style>

      <div className="page-enter" key={page}>
        {page === "home"        && <Landing nav={nav} />}
        {page === "login"       && <AuthPage nav={nav} />}
        {page === "booking"     && <BookingPage nav={nav} />}
        {page === "tabledetail" && <TableDetailPage nav={nav} data={pageData as { tableId:number; guests:number; date:string; time:string }} />}
        {page === "order"       && <OrderPage nav={nav} />}
        {page === "cart"        && <CartPage nav={nav} data={pageData as { cart:{id:number;qty:number}[]; total:number }} />}
        {page === "dashboard"   && <UserDashboard nav={nav} />}
        {page === "admin"       && <AdminDashboard nav={nav} />}
      </div>

      <NavBar current={page} nav={nav} />
    </div>
  );
}
