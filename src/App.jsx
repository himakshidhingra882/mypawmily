import { useState, useEffect } from "react";
import { Heart, Search, Home, Plus, Edit3, Trash2, X, Check, ChevronDown, MapPin, Phone, Mail, Clock, Users, Shield, LogOut, CheckCircle, ArrowRight, Filter, PawPrint, Eye, Star, Quote, Activity, Stethoscope, Baby, BarChart3, TrendingUp, Sparkles } from "lucide-react";

// ─── Palette ───
const P = {
  forest: "#1B4332", forestLight: "#2D6A4F", sage: "#74A68D", cream: "#FDF8F0", warmBg: "#FAF6F1",
  amber: "#E8985E", amberLight: "#F0B888", rose: "#D4726A", charcoal: "#2D3436", muted: "#6B7280",
  lavender: "#8B7EC8", border: "#E8E0D4", white: "#FFFFFF", green: "#22C55E", red: "#EF4444",
  yellow: "#F59E0B", shadow: "0 2px 12px rgba(27,67,50,0.06)",
};
const serif = { fontFamily: "'DM Serif Display', serif" };
const ADMIN_PIN = "1234";

// ─── Seed Data ───
const SEED_ANIMALS = [
  { id: 1, name: "Bella", type: "Dog", breed: "Indian Pariah", age: 2, size: "Medium", gender: "Female", energy: "High", apartmentOk: false, kidsOk: true, dogsOk: true, catsOk: false, specialNeeds: false, vaccinated: true, sterilized: true, city: "Delhi", shelter: "Friendicoes", status: "available", story: "Bella was rescued from a construction site in Dwarka. After treatment for a leg injury, she became one of the most affectionate dogs at the shelter. She greets every visitor with a wagging tail and gently holds your hand with her paw when she wants attention.", medical: "Leg injury treated, fully recovered. Up to date on all vaccinations.", emoji: "🐕", listedBy: "admin", createdAt: Date.now() },
  { id: 2, name: "Mochi", type: "Cat", breed: "Persian Mix", age: 1, size: "Small", gender: "Male", energy: "Low", apartmentOk: true, kidsOk: true, dogsOk: false, catsOk: true, specialNeeds: false, vaccinated: true, sterilized: true, city: "Mumbai", shelter: "YODA", status: "available", story: "Mochi was found as a tiny kitten in Andheri, barely three weeks old. Hand-raised by a volunteer, he grew into a calm boy who loves sunbeams and chin scratches. He purrs loudly enough to hear from the next room.", medical: "Dewormed, vaccinated, neutered.", emoji: "🐱", listedBy: "admin", createdAt: Date.now() },
  { id: 3, name: "Rocky", type: "Dog", breed: "Labrador Mix", age: 4, size: "Large", gender: "Male", energy: "High", apartmentOk: false, kidsOk: true, dogsOk: true, catsOk: false, specialNeeds: false, vaccinated: true, sterilized: true, city: "Bangalore", shelter: "CUPA", status: "available", story: "Rocky spent three years chained outside a warehouse. When the business shut down, he was left behind. Despite his past, he trusts people completely and will fetch tennis balls until your arm gives out.", medical: "Healthy. All vaccinations current.", emoji: "🐕", listedBy: "admin", createdAt: Date.now() },
  { id: 4, name: "Luna", type: "Cat", breed: "Indian Shorthair", age: 3, size: "Medium", gender: "Female", energy: "Medium", apartmentOk: true, kidsOk: false, dogsOk: false, catsOk: true, specialNeeds: true, vaccinated: true, sterilized: true, city: "Delhi", shelter: "Friendicoes", status: "available", story: "Luna lost her right eye to an untreated infection. An auto driver found her hiding under his vehicle. She's shy at first but once she decides you're her person, she follows you everywhere. Needs daily eye drops.", medical: "Right eye removed. Requires daily eye drops. Otherwise healthy.", emoji: "🐱", listedBy: "admin", createdAt: Date.now() },
  { id: 5, name: "Bruno", type: "Dog", breed: "Indian Pariah", age: 1, size: "Medium", gender: "Male", energy: "High", apartmentOk: true, kidsOk: true, dogsOk: true, catsOk: true, specialNeeds: false, vaccinated: true, sterilized: false, city: "Pune", shelter: "RESQ", status: "available", story: "Bruno was the runt of a litter of six. His siblings were adopted fast, but Bruno waited three months. He makes up for his size with personality — he knows sit, shake, and roll over.", medical: "Vaccinated. Sterilization scheduled.", emoji: "🐕", listedBy: "admin", createdAt: Date.now() },
  { id: 6, name: "Tiger", type: "Dog", breed: "Indian Pariah", age: 7, size: "Large", gender: "Male", energy: "Low", apartmentOk: false, kidsOk: true, dogsOk: true, catsOk: true, specialNeeds: false, vaccinated: true, sterilized: true, city: "Hyderabad", shelter: "PFA Hyderabad", status: "available", story: "Tiger has been at PFA for two years — the longest resident. A senior gentleman who asks for nothing except a warm spot in the sun and a hand to rest his head on. Calm, house-trained, and uses his deep bark exactly once a day at dinner time.", medical: "Senior dog. Joints monitored. All vaccinations current.", emoji: "🐕", listedBy: "admin", createdAt: Date.now() },
  { id: 7, name: "Shadow", type: "Cat", breed: "Bombay", age: 2, size: "Small", gender: "Female", energy: "Medium", apartmentOk: true, kidsOk: false, dogsOk: false, catsOk: true, specialNeeds: false, vaccinated: true, sterilized: true, city: "Bangalore", shelter: "CUPA", status: "available", story: "Shadow is an all-black cat found during a monsoon downpour inside a drainpipe. She's a skilled huntress of toy mice and laser dots, and has a distinctive chirping sound she makes when she spots birds through the window.", medical: "All vaccinations current. Spayed.", emoji: "🐱", listedBy: "admin", createdAt: Date.now() },
  { id: 8, name: "Daisy", type: "Dog", breed: "Beagle Mix", age: 3, size: "Small", gender: "Female", energy: "Medium", apartmentOk: true, kidsOk: true, dogsOk: true, catsOk: false, specialNeeds: false, vaccinated: true, sterilized: true, city: "Mumbai", shelter: "YODA", status: "available", story: "Daisy was rescued from an illegal breeding facility in Vasai. She'd never walked on grass or chased a ball. The first time a volunteer sat on the floor with her, Daisy climbed into their lap and fell asleep. Timid with strangers but fiercely loyal once bonded.", medical: "Healthy. Vaccinated. Spayed.", emoji: "🐕", listedBy: "admin", createdAt: Date.now() },
];

const ADOPTION_STEPS = [
  { key: "app_review", label: "Application reviewed" },
  { key: "phone_screen", label: "Phone screening done" },
  { key: "home_visit_scheduled", label: "Home visit scheduled" },
  { key: "home_visit_done", label: "Home visit completed" },
  { key: "meet_greet", label: "Meet & greet done" },
  { key: "refs_checked", label: "References checked" },
  { key: "fee_paid", label: "Adoption fee paid" },
  { key: "agreement_signed", label: "Agreement signed" },
];

const POST_ADOPTION = [
  { key: "week1", label: "1-week follow-up", days: 7 },
  { key: "month1", label: "1-month follow-up", days: 30 },
  { key: "month3", label: "3-month follow-up", days: 90 },
  { key: "month6", label: "6-month follow-up", days: 180 },
];

const QUIZ_QUESTIONS = [
  { id: "type", q: "Dog or cat?", opts: ["Dog", "Cat", "Either"] },
  { id: "experience", q: "Pet ownership experience?", opts: ["First time", "Had pets as a child", "Currently have / recently had"] },
  { id: "housing", q: "Living situation?", opts: ["Apartment", "Apartment with terrace", "Independent house with yard"] },
  { id: "children", q: "Children at home?", opts: ["No children", "Under 6", "6–14", "Teenagers"] },
  { id: "hours", q: "Hours someone is home daily?", opts: ["Under 4", "4–8", "8+", "Always home"] },
  { id: "existingPets", q: "Other pets?", opts: ["None", "Dog(s)", "Cat(s)", "Both"] },
  { id: "energy", q: "Energy level you want?", opts: ["Calm companion", "Moderate", "High energy"] },
  { id: "size", q: "Size preference?", opts: ["Small", "Medium", "Large", "No preference"] },
  { id: "specialNeeds", q: "Open to special needs?", opts: ["Yes", "Maybe", "No"] },
];

// ─── Storage ───
function load(key, fallback) {
  try { const v = localStorage.getItem("sahara_" + key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function save(key, data) {
  try { localStorage.setItem("sahara_" + key, JSON.stringify(data)); } catch (e) { console.error(e); }
}

// ─── Match scoring ───
function matchScore(ans, a) {
  let s = 0, mx = 0;
  const w = { type: 12, experience: 15, housing: 20, children: 15, hours: 10, existingPets: 15, energy: 15, size: 5, specialNeeds: 3 };
  mx += w.type;
  if (ans.type === "Either") s += w.type;
  else if ((ans.type === "Dog" && a.type === "Dog") || (ans.type === "Cat" && a.type === "Cat")) s += w.type;
  mx += w.experience;
  if (ans.experience === "Currently have / recently had") s += w.experience;
  else if (ans.experience === "Had pets as a child") s += a.energy === "Low" ? w.experience : w.experience * 0.7;
  else s += (a.energy === "Low" && !a.specialNeeds) ? w.experience * 0.8 : w.experience * 0.4;
  mx += w.housing;
  if (ans.housing === "Independent house with yard") s += w.housing;
  else if (ans.housing === "Apartment with terrace") s += a.apartmentOk ? w.housing : w.housing * 0.3;
  else s += a.apartmentOk ? w.housing * 0.9 : 0;
  mx += w.children;
  if (ans.children === "No children") s += w.children; else s += a.kidsOk ? w.children : 0;
  mx += w.hours;
  if (ans.hours === "Always home") s += w.hours;
  else if (ans.hours === "8+") s += w.hours * 0.9;
  else if (ans.hours === "4–8") s += a.energy === "Low" ? w.hours * 0.8 : w.hours * 0.5;
  else s += a.energy === "Low" ? w.hours * 0.5 : w.hours * 0.2;
  mx += w.existingPets;
  if (ans.existingPets === "None") s += w.existingPets;
  else if (ans.existingPets === "Dog(s)") s += a.dogsOk ? w.existingPets : 0;
  else if (ans.existingPets === "Cat(s)") s += a.catsOk ? w.existingPets : 0;
  else s += (a.dogsOk && a.catsOk) ? w.existingPets : 0;
  mx += w.energy;
  const eMap = { "Calm companion": "Low", "Moderate": "Medium", "High energy": "High" };
  const eArr = ["Low", "Medium", "High"];
  if (eMap[ans.energy] === a.energy) s += w.energy;
  else if (Math.abs(eArr.indexOf(eMap[ans.energy]) - eArr.indexOf(a.energy)) === 1) s += w.energy * 0.6;
  else s += w.energy * 0.2;
  mx += w.size;
  if (ans.size === "No preference") s += w.size; else s += ans.size === a.size ? w.size : w.size * 0.3;
  mx += w.specialNeeds;
  if (!a.specialNeeds) s += w.specialNeeds;
  else if (ans.specialNeeds === "Yes") s += w.specialNeeds;
  else if (ans.specialNeeds === "Maybe") s += w.specialNeeds * 0.5;
  return Math.round((s / mx) * 100);
}

// ─── UI primitives ───
function Btn({ children, variant = "primary", size = "md", onClick, style: st, disabled, ...r }) {
  const base = { border: "none", borderRadius: 10, cursor: disabled ? "default" : "pointer", fontWeight: 600, fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 6, transition: "all 0.15s", opacity: disabled ? 0.5 : 1 };
  const sz = { sm: { padding: "6px 14px", fontSize: 13 }, md: { padding: "10px 20px", fontSize: 14 }, lg: { padding: "14px 28px", fontSize: 16 } };
  const vr = { primary: { background: P.forest, color: P.white }, secondary: { background: P.white, color: P.forest, border: `1.5px solid ${P.border}` }, danger: { background: P.red, color: P.white }, amber: { background: P.amber, color: P.white }, ghost: { background: "transparent", color: P.muted, padding: "6px 10px" } };
  return <button onClick={disabled ? undefined : onClick} style={{ ...base, ...sz[size], ...vr[variant], ...st }} disabled={disabled} {...r}>{children}</button>;
}

function Input({ label, value, onChange, type = "text", placeholder, required, textarea, options, style: st, ...r }) {
  const sh = { width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${P.border}`, fontSize: 14, fontFamily: "inherit", background: P.white, color: P.charcoal, boxSizing: "border-box", outline: "none" };
  return (
    <div style={{ marginBottom: 14, ...st }}>
      {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: P.charcoal, marginBottom: 5 }}>{label}{required && <span style={{ color: P.red }}> *</span>}</label>}
      {options ? <select value={value} onChange={e => onChange(e.target.value)} style={{ ...sh, cursor: "pointer" }} {...r}>{options.map(o => <option key={o} value={o}>{o}</option>)}</select>
       : textarea ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={4} style={{ ...sh, resize: "vertical" }} {...r} />
       : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={sh} {...r} />}
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: 10, fontSize: 14 }}>
      <div onClick={() => onChange(!checked)} style={{ width: 40, height: 22, borderRadius: 11, background: checked ? P.forest : P.border, position: "relative", transition: "0.2s", cursor: "pointer" }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: P.white, position: "absolute", top: 2, left: checked ? 20 : 2, transition: "0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.15)" }} />
      </div>
      {label}
    </label>
  );
}

function Badge({ children, color = P.sage }) {
  return <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 6, background: `${color}18`, color, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>;
}

function StatusBadge({ status }) {
  const m = { available: [P.green, "Available"], adopted: [P.forest, "Adopted"], pending: [P.yellow, "Pending"], review: [P.amber, "Under Review"], approved: [P.green, "Approved"], rejected: [P.red, "Rejected"], submitted: [P.lavender, "Submitted"] };
  const [c, l] = m[status] || [P.muted, status];
  return <Badge color={c}>{l}</Badge>;
}

function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 300, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto" }} onClick={onClose}>
      <div style={{ background: P.white, borderRadius: 20, width: "100%", maxWidth: wide ? 800 : 560, position: "relative", margin: "auto 0" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderBottom: `1px solid ${P.border}` }}>
          <h3 style={{ ...serif, fontSize: 22, margin: 0, color: P.forest }}>{title}</h3>
          <button onClick={onClose} style={{ background: `${P.muted}15`, border: "none", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><X size={16} /></button>
        </div>
        <div style={{ padding: 24, maxHeight: "70vh", overflowY: "auto" }}>{children}</div>
      </div>
    </div>
  );
}

function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 4, background: `${P.muted}10`, padding: 4, borderRadius: 12, marginBottom: 24 }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{ flex: 1, padding: "9px 16px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: active === t.id ? P.white : "transparent", color: active === t.id ? P.forest : P.muted, boxShadow: active === t.id ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "0.15s" }}>
          {t.label}{t.count !== undefined ? ` (${t.count})` : ""}
        </button>
      ))}
    </div>
  );
}

// ─── Animal Form ───
function AnimalForm({ initial, onSave, onCancel, isPublicListing }) {
  const empty = { name: "", type: "Dog", breed: "", age: "", size: "Medium", gender: "Female", energy: "Medium", apartmentOk: false, kidsOk: false, dogsOk: false, catsOk: false, specialNeeds: false, vaccinated: false, sterilized: false, city: "", shelter: "", story: "", medical: "", emoji: "🐕",
    ...(isPublicListing ? { listerName: "", listerPhone: "", listerEmail: "", listerCity: "", reasonForListing: "", howLongOwned: "", surrenderTimeline: "" } : {}) };
  const [f, setF] = useState(initial || empty);
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const valid = f.name && f.breed && f.age && f.city && f.story && (!isPublicListing || (f.listerName && f.listerPhone));

  return (
    <div>
      {isPublicListing && (
        <div style={{ marginBottom: 20, padding: 16, background: `${P.amber}10`, borderRadius: 12, borderLeft: `4px solid ${P.amber}` }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: P.charcoal, marginBottom: 8 }}>Your details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
            <Input label="Your name" value={f.listerName} onChange={v => set("listerName", v)} required placeholder="Full name" />
            <Input label="Phone" value={f.listerPhone} onChange={v => set("listerPhone", v)} required placeholder="+91..." />
            <Input label="Email" value={f.listerEmail} onChange={v => set("listerEmail", v)} placeholder="email@example.com" />
            <Input label="Your city" value={f.listerCity} onChange={v => set("listerCity", v)} placeholder="City" />
          </div>
          <Input label="Reason for listing" value={f.reasonForListing} onChange={v => set("reasonForListing", v)} textarea placeholder="Why are you looking to rehome this animal?" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
            <Input label="How long have you had them?" value={f.howLongOwned} onChange={v => set("howLongOwned", v)} placeholder="e.g. 2 years" />
            <Input label="Surrender timeline" value={f.surrenderTimeline} onChange={v => set("surrenderTimeline", v)} placeholder="e.g. Within 2 weeks" />
          </div>
        </div>
      )}
      <div style={{ fontWeight: 600, fontSize: 14, color: P.charcoal, marginBottom: 12 }}>Animal details</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
        <Input label="Name" value={f.name} onChange={v => set("name", v)} required placeholder="Animal's name" />
        <Input label="Type" value={f.type} onChange={v => { set("type", v); set("emoji", v === "Cat" ? "🐱" : "🐕"); }} options={["Dog", "Cat"]} />
        <Input label="Breed" value={f.breed} onChange={v => set("breed", v)} required placeholder="e.g. Indian Pariah" />
        <Input label="Age (years)" value={f.age} onChange={v => set("age", v)} required type="number" placeholder="2" />
        <Input label="Size" value={f.size} onChange={v => set("size", v)} options={["Small", "Medium", "Large"]} />
        <Input label="Gender" value={f.gender} onChange={v => set("gender", v)} options={["Male", "Female"]} />
        <Input label="Energy" value={f.energy} onChange={v => set("energy", v)} options={["Low", "Medium", "High"]} />
        <Input label="City" value={f.city} onChange={v => set("city", v)} required placeholder="City" />
      </div>
      {!isPublicListing && <Input label="Shelter / Source" value={f.shelter} onChange={v => set("shelter", v)} placeholder="Shelter name or 'Individual'" />}
      <Input label="Their story" value={f.story} onChange={v => set("story", v)} required textarea placeholder="How were they found, personality, what makes them special..." />
      <Input label="Medical history" value={f.medical} onChange={v => set("medical", v)} textarea placeholder="Vaccinations, treatments, conditions..." />
      <div style={{ fontWeight: 600, fontSize: 14, color: P.charcoal, marginBottom: 12, marginTop: 8 }}>Compatibility</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
        <Toggle label="Apartment friendly" checked={f.apartmentOk} onChange={v => set("apartmentOk", v)} />
        <Toggle label="Good with children" checked={f.kidsOk} onChange={v => set("kidsOk", v)} />
        <Toggle label="Good with dogs" checked={f.dogsOk} onChange={v => set("dogsOk", v)} />
        <Toggle label="Good with cats" checked={f.catsOk} onChange={v => set("catsOk", v)} />
        <Toggle label="Special needs" checked={f.specialNeeds} onChange={v => set("specialNeeds", v)} />
        <Toggle label="Vaccinated" checked={f.vaccinated} onChange={v => set("vaccinated", v)} />
        <Toggle label="Sterilized" checked={f.sterilized} onChange={v => set("sterilized", v)} />
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20, paddingTop: 16, borderTop: `1px solid ${P.border}` }}>
        <Btn variant="secondary" onClick={onCancel}>Cancel</Btn>
        <Btn disabled={!valid} onClick={() => onSave(f)}>{isPublicListing ? "Submit for review" : (initial ? "Save changes" : "Add animal")}</Btn>
      </div>
    </div>
  );
}

// ─── Adoption Application Form ───
function AdoptionAppForm({ animal, onSubmit, onCancel }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", city: "", address: "", housing: "Apartment", ownRent: "Rent", houseMembers: "", children: "None", otherPets: "None", otherPetsDetail: "", hoursAway: "4-8", experience: "First time", whyAdopt: "", vetName: "", refName: "", refPhone: "", agreedTerms: false });
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const valid = f.name && f.phone && f.address && f.whyAdopt && f.agreedTerms;

  return (
    <div>
      <div style={{ padding: 14, background: `${P.forest}08`, borderRadius: 12, marginBottom: 20, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 36 }}>{animal.emoji}</div>
        <div>
          <div style={{ fontWeight: 600, color: P.forest }}>{animal.name}</div>
          <div style={{ fontSize: 13, color: P.muted }}>{animal.breed} · {animal.age} yr{animal.age != 1 ? "s" : ""} · {animal.city}</div>
        </div>
      </div>
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>Your information</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
        <Input label="Full name" value={f.name} onChange={v => set("name", v)} required />
        <Input label="Phone" value={f.phone} onChange={v => set("phone", v)} required placeholder="+91..." />
        <Input label="Email" value={f.email} onChange={v => set("email", v)} />
        <Input label="City" value={f.city} onChange={v => set("city", v)} />
      </div>
      <Input label="Full address" value={f.address} onChange={v => set("address", v)} required textarea placeholder="Complete address with pin code" />
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10, marginTop: 8 }}>Living situation</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
        <Input label="Housing" value={f.housing} onChange={v => set("housing", v)} options={["Apartment", "Apartment with terrace", "Independent house", "Farm house"]} />
        <Input label="Own / Rent" value={f.ownRent} onChange={v => set("ownRent", v)} options={["Own", "Rent"]} />
        <Input label="Household members" value={f.houseMembers} onChange={v => set("houseMembers", v)} placeholder="e.g. 4 adults" />
        <Input label="Children" value={f.children} onChange={v => set("children", v)} options={["None", "Under 3", "3-6", "6-12", "Teenagers"]} />
        <Input label="Other pets" value={f.otherPets} onChange={v => set("otherPets", v)} options={["None", "Dog(s)", "Cat(s)", "Both", "Other"]} />
        <Input label="Hours away daily" value={f.hoursAway} onChange={v => set("hoursAway", v)} options={["Under 4", "4-8", "8-12", "Always home"]} />
      </div>
      {f.otherPets !== "None" && <Input label="Details about existing pets" value={f.otherPetsDetail} onChange={v => set("otherPetsDetail", v)} placeholder="Breed, age, temperament..." />}
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10, marginTop: 8 }}>Experience & intent</div>
      <Input label="Pet experience" value={f.experience} onChange={v => set("experience", v)} options={["First time", "Had pets growing up", "Currently own / recently owned", "Professional experience"]} />
      <Input label="Why do you want to adopt this animal?" value={f.whyAdopt} onChange={v => set("whyAdopt", v)} required textarea placeholder="Tell us why this animal is right for you..." />
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10, marginTop: 8 }}>References (optional)</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 14px" }}>
        <Input label="Vet name" value={f.vetName} onChange={v => set("vetName", v)} />
        <Input label="Reference name" value={f.refName} onChange={v => set("refName", v)} />
        <Input label="Reference phone" value={f.refPhone} onChange={v => set("refPhone", v)} />
      </div>
      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 16, fontSize: 13, cursor: "pointer", lineHeight: 1.5 }}>
        <input type="checkbox" checked={f.agreedTerms} onChange={e => set("agreedTerms", e.target.checked)} style={{ marginTop: 3 }} />
        I confirm all information is accurate. I understand adoption involves a home visit, and the shelter reserves the right to deny applications. I commit to providing lifelong care.
      </label>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20, paddingTop: 16, borderTop: `1px solid ${P.border}` }}>
        <Btn variant="secondary" onClick={onCancel}>Cancel</Btn>
        <Btn disabled={!valid} onClick={() => onSubmit(f)}>Submit application</Btn>
      </div>
    </div>
  );
}

// ─── Animal Card ───
function AnimalCard({ animal, onView, onApply }) {
  return (
    <div style={{ background: P.white, borderRadius: 16, overflow: "hidden", boxShadow: P.shadow, border: `1px solid ${P.border}`, transition: "transform 0.2s", cursor: "pointer" }}
      onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"} onMouseOut={e => e.currentTarget.style.transform = "none"} onClick={() => onView(animal)}>
      <div style={{ height: 150, background: `linear-gradient(135deg, ${animal.type === "Dog" ? P.amber : P.sage}20, ${animal.type === "Dog" ? P.amber : P.sage}40)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative" }}>
        {animal.emoji}
        <div style={{ position: "absolute", top: 10, right: 10 }}><StatusBadge status={animal.status} /></div>
        {animal.specialNeeds && <div style={{ position: "absolute", top: 10, left: 10 }}><Badge color={P.lavender}>Special needs</Badge></div>}
        {animal.matchScore != null && <div style={{ position: "absolute", bottom: 10, left: 10, background: animal.matchScore >= 80 ? P.forest : animal.matchScore >= 60 ? P.amber : P.muted, color: P.white, padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}>{animal.matchScore}% match</div>}
      </div>
      <div style={{ padding: "12px 16px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <h3 style={{ ...serif, fontSize: 20, margin: 0, color: P.forest }}>{animal.name}</h3>
          <span style={{ fontSize: 12, color: P.muted }}>{animal.breed}</span>
        </div>
        <div style={{ display: "flex", gap: 6, fontSize: 13, color: P.muted, marginBottom: 8, flexWrap: "wrap" }}>
          <span>{animal.gender}</span><span>·</span><span>{animal.age}y</span><span>·</span><span>{animal.size}</span><span>·</span><span><MapPin size={11} style={{ verticalAlign: -1 }} /> {animal.city}</span>
        </div>
        <p style={{ fontSize: 13, color: P.muted, lineHeight: 1.5, margin: "0 0 10px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{animal.story}</p>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
          {animal.vaccinated && <Badge color={P.forestLight}>Vaccinated</Badge>}
          {animal.sterilized && <Badge color={P.forestLight}>Sterilized</Badge>}
          {animal.kidsOk && <Badge color={P.amber}>Kids OK</Badge>}
          {animal.apartmentOk && <Badge color={P.lavender}>Apt OK</Badge>}
        </div>
        {animal.status === "available" && (
          <Btn size="sm" style={{ width: "100%", justifyContent: "center" }} onClick={e => { e.stopPropagation(); onApply(animal); }}>
            <Heart size={14} /> Apply to adopt
          </Btn>
        )}
      </div>
    </div>
  );
}

// ─── Admin Application Row ───
function AppRow({ app, animals, onUpdate }) {
  const [exp, setExp] = useState(false);
  const animal = animals.find(a => a.id === app.animalId);
  const pre = app.preAdoption || {};
  const post = app.postAdoption || {};

  return (
    <div style={{ background: P.white, borderRadius: 14, border: `1px solid ${P.border}`, marginBottom: 12, overflow: "hidden" }}>
      <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }} onClick={() => setExp(!exp)}>
        <div style={{ fontSize: 24 }}>{animal?.emoji || "🐾"}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{app.name} → {animal?.name || "?"}</div>
          <div style={{ fontSize: 12, color: P.muted }}>{app.phone} · {new Date(app.createdAt).toLocaleDateString("en-IN")}</div>
        </div>
        <StatusBadge status={app.status} />
        <ChevronDown size={16} style={{ color: P.muted, transform: exp ? "rotate(180deg)" : "none", transition: "0.2s" }} />
      </div>
      {exp && (
        <div style={{ padding: "0 18px 18px", borderTop: `1px solid ${P.border}` }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14, fontSize: 13 }}>
            <div><span style={{ color: P.muted }}>Housing:</span> {app.housing} ({app.ownRent})</div>
            <div><span style={{ color: P.muted }}>Members:</span> {app.houseMembers || "—"}</div>
            <div><span style={{ color: P.muted }}>Children:</span> {app.children}</div>
            <div><span style={{ color: P.muted }}>Other pets:</span> {app.otherPets}</div>
            <div><span style={{ color: P.muted }}>Hours away:</span> {app.hoursAway}</div>
            <div><span style={{ color: P.muted }}>Experience:</span> {app.experience}</div>
          </div>
          <div style={{ marginTop: 12, padding: 12, background: P.warmBg, borderRadius: 10, fontSize: 13 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Why they want to adopt:</div>
            <div style={{ color: P.muted, lineHeight: 1.6 }}>{app.whyAdopt}</div>
          </div>
          <div style={{ marginTop: 8, padding: 12, background: P.warmBg, borderRadius: 10, fontSize: 13 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Address:</div>
            <div style={{ color: P.muted }}>{app.address}</div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            {app.status === "submitted" && <><Btn size="sm" onClick={() => onUpdate(app.id, { status: "review" })}>Start review</Btn><Btn size="sm" variant="danger" onClick={() => onUpdate(app.id, { status: "rejected" })}>Reject</Btn></>}
            {app.status === "review" && <><Btn size="sm" onClick={() => onUpdate(app.id, { status: "approved" })}>Approve</Btn><Btn size="sm" variant="danger" onClick={() => onUpdate(app.id, { status: "rejected" })}>Reject</Btn></>}
            {app.status === "approved" && <Btn size="sm" variant="amber" onClick={() => onUpdate(app.id, { status: "adopted" })}>Mark adopted</Btn>}
          </div>
          {(app.status === "review" || app.status === "approved") && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>Pre-adoption checklist</div>
              {ADOPTION_STEPS.map(s => (
                <label key={s.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: `1px solid ${P.border}22`, cursor: "pointer", fontSize: 13 }}>
                  <div onClick={() => onUpdate(app.id, { preAdoption: { ...pre, [s.key]: !pre[s.key] } })}
                    style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${pre[s.key] ? P.green : P.border}`, background: pre[s.key] ? `${P.green}15` : P.white, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                    {pre[s.key] && <Check size={14} color={P.green} />}
                  </div>
                  {s.label}
                </label>
              ))}
            </div>
          )}
          {app.status === "adopted" && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>Post-adoption follow-ups</div>
              {POST_ADOPTION.map(s => (
                <label key={s.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: `1px solid ${P.border}22`, cursor: "pointer", fontSize: 13 }}>
                  <div onClick={() => onUpdate(app.id, { postAdoption: { ...post, [s.key]: !post[s.key] } })}
                    style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${post[s.key] ? P.green : P.border}`, background: post[s.key] ? `${P.green}15` : P.white, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                    {post[s.key] && <Check size={14} color={P.green} />}
                  </div>
                  {s.label}
                </label>
              ))}
              <Input label="Follow-up notes" value={app.followUpNotes || ""} onChange={v => onUpdate(app.id, { followUpNotes: v })} textarea placeholder="Notes from follow-up calls..." style={{ marginTop: 10, marginBottom: 0 }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════ MAIN APP ═══════════
export default function App() {
  const [animals, setAnimals] = useState(() => load("animals", SEED_ANIMALS));
  const [applications, setApplications] = useState(() => load("apps", []));
  const [listings, setListings] = useState(() => load("listings", []));

  const [page, setPage] = useState("home");
  const [isAdmin, setIsAdmin] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [adminTab, setAdminTab] = useState("animals");

  const [editAnimal, setEditAnimal] = useState(null);
  const [viewAnimal, setViewAnimal] = useState(null);
  const [applyAnimal, setApplyAnimal] = useState(null);
  const [showListForm, setShowListForm] = useState(false);
  const [toast, setToast] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  // Match quiz state
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [matchResults, setMatchResults] = useState(null);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const saveA = (next) => { setAnimals(next); save("animals", next); };
  const saveAp = (next) => { setApplications(next); save("apps", next); };
  const saveLi = (next) => { setListings(next); save("listings", next); };

  // CRUD
  const handleSaveAnimal = (form) => {
    if (editAnimal === "new") {
      saveA([...animals, { ...form, id: Date.now(), age: Number(form.age), status: "available", listedBy: "admin", createdAt: Date.now() }]);
      flash("Animal added");
    } else {
      saveA(animals.map(a => a.id === editAnimal.id ? { ...a, ...form, age: Number(form.age) } : a));
      flash("Animal updated");
    }
    setEditAnimal(null);
  };

  const handleDeleteAnimal = (id) => { if (confirm("Delete this animal?")) { saveA(animals.filter(a => a.id !== id)); flash("Deleted"); } };

  const handleUpdateApp = (appId, changes) => {
    const next = applications.map(a => a.id === appId ? { ...a, ...changes } : a);
    saveAp(next);
    if (changes.status === "adopted") {
      const app = next.find(a => a.id === appId);
      if (app) saveA(animals.map(a => a.id === app.animalId ? { ...a, status: "adopted" } : a));
      flash("Marked adopted!");
    }
  };

  const handleListSubmit = (form) => {
    saveLi([...listings, { ...form, id: Date.now(), age: Number(form.age), status: "submitted", createdAt: Date.now() }]);
    setShowListForm(false);
    flash("Submitted for review!");
  };

  const handleApproveListing = (listing) => {
    saveA([...animals, { id: Date.now(), name: listing.name, type: listing.type, breed: listing.breed, age: Number(listing.age), size: listing.size, gender: listing.gender, energy: listing.energy, apartmentOk: listing.apartmentOk, kidsOk: listing.kidsOk, dogsOk: listing.dogsOk, catsOk: listing.catsOk, specialNeeds: listing.specialNeeds, vaccinated: listing.vaccinated, sterilized: listing.sterilized, city: listing.city, shelter: `Listed by ${listing.listerName}`, status: "available", story: listing.story, medical: listing.medical, emoji: listing.type === "Cat" ? "🐱" : "🐕", listedBy: "public", createdAt: Date.now() }]);
    saveLi(listings.map(l => l.id === listing.id ? { ...l, status: "approved" } : l));
    flash("Approved & listed!");
  };

  const handleAdoptSubmit = (form) => {
    saveAp([...applications, { ...form, id: Date.now(), animalId: applyAnimal.id, status: "submitted", preAdoption: {}, postAdoption: {}, followUpNotes: "", createdAt: Date.now() }]);
    setApplyAnimal(null);
    flash("Application submitted!");
  };

  // Quiz
  const handleQuizAnswer = (qId, ans) => {
    const next = { ...quizAnswers, [qId]: ans };
    setQuizAnswers(next);
    if (quizStep < QUIZ_QUESTIONS.length - 1) setTimeout(() => setQuizStep(quizStep + 1), 200);
    else {
      const scored = animals.filter(a => a.status === "available").map(a => ({ ...a, matchScore: matchScore(next, a) })).sort((a, b) => b.matchScore - a.matchScore);
      setMatchResults(scored.slice(0, 6));
      setShowQuiz(false);
      setPage("results");
    }
  };

  const tryLogin = () => { if (pinInput === ADMIN_PIN) { setIsAdmin(true); setPinError(false); setPage("admin"); } else setPinError(true); };

  const browseAnimals = animals.filter(a => {
    if (a.status !== "available") return false;
    if (typeFilter !== "All" && a.type !== typeFilter) return false;
    if (searchQ) { const q = searchQ.toLowerCase(); return a.name.toLowerCase().includes(q) || a.breed.toLowerCase().includes(q) || a.city.toLowerCase().includes(q); }
    return true;
  });

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: P.warmBg, color: P.charcoal, minHeight: "100vh" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;500;600;700&display=swap'); * { box-sizing: border-box; } body { margin: 0; }`}</style>

      {toast && <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 500, background: P.forest, color: P.white, padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 500, boxShadow: "0 4px 20px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", gap: 8 }}><CheckCircle size={16} />{toast}</div>}

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: P.white, borderBottom: `1px solid ${P.border}`, padding: "0 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => { setPage("home"); setViewAnimal(null); setMatchResults(null); }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: P.forest, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🐾</div>
            <span style={{ ...serif, fontSize: 18, color: P.forest }}>Sahara</span>
          </div>
          <div style={{ display: "flex", gap: 2 }}>
            {[{ id: "home", l: "Home" }, { id: "browse", l: "Adopt" }, { id: "match", l: "Match" }, { id: "list", l: "List" }].map(t => (
              <button key={t.id} onClick={() => { if (t.id === "match") { setShowQuiz(true); setQuizStep(0); setQuizAnswers({}); } else setPage(t.id); setViewAnimal(null); }}
                style={{ padding: "7px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500, background: page === t.id ? P.forest : "transparent", color: page === t.id ? P.white : P.muted }}>{t.l}</button>
            ))}
            <button onClick={() => { if (isAdmin) setPage("admin"); else setPage("login"); }}
              style={{ padding: "7px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500, background: page === "admin" ? P.forest : "transparent", color: page === "admin" ? P.white : P.muted, display: "flex", alignItems: "center", gap: 4 }}>
              <Shield size={13} /> {isAdmin ? "Admin" : "Login"}
            </button>
          </div>
        </div>
      </nav>

      {/* ═══ HOME ═══ */}
      {page === "home" && (
        <>
          <section style={{ background: `linear-gradient(135deg, ${P.forest}, ${P.forestLight})`, padding: "60px 20px", color: P.white, textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🐾</div>
            <h1 style={{ ...serif, fontSize: 38, margin: "0 0 12px", fontWeight: 400, lineHeight: 1.2 }}>Every rescued animal<br />deserves the <span style={{ color: P.amberLight }}>right</span> home</h1>
            <p style={{ fontSize: 15, opacity: 0.8, maxWidth: 440, margin: "0 auto 28px" }}>One platform, all shelters. Find companions who fit your life.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Btn variant="amber" size="lg" onClick={() => setPage("browse")}><Search size={16} /> Browse animals</Btn>
              <Btn size="lg" onClick={() => { setShowQuiz(true); setQuizStep(0); setQuizAnswers({}); }} style={{ background: "rgba(255,255,255,0.15)", color: P.white, border: "1px solid rgba(255,255,255,0.25)" }}><Heart size={16} /> Find my match</Btn>
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 36, marginTop: 40, opacity: 0.85, flexWrap: "wrap" }}>
              {[{ n: animals.filter(a => a.status === "available").length, l: "Available" }, { n: animals.filter(a => a.status === "adopted").length, l: "Adopted" }, { n: new Set(animals.map(a => a.shelter)).size, l: "Sources" }].map(s => (
                <div key={s.l}><div style={{ ...serif, fontSize: 26 }}>{s.n}</div><div style={{ fontSize: 12, opacity: 0.7 }}>{s.l}</div></div>
              ))}
            </div>
          </section>
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ ...serif, fontSize: 24, color: P.forest, margin: 0 }}>Recently added</h2>
              <Btn variant="ghost" onClick={() => setPage("browse")}>See all <ArrowRight size={14} /></Btn>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270, 1fr))", gap: 20 }}>
              {animals.filter(a => a.status === "available").slice(-4).reverse().map(a => (
                <AnimalCard key={a.id} animal={a} onView={setViewAnimal} onApply={setApplyAnimal} />
              ))}
            </div>
          </section>
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 40px" }}>
            <div style={{ background: `linear-gradient(135deg, ${P.forest}, ${P.forestLight})`, borderRadius: 20, padding: "40px 32px", color: P.white, textAlign: "center" }}>
              <h2 style={{ ...serif, fontSize: 24, marginBottom: 10, fontWeight: 400 }}>Know an animal that needs a home?</h2>
              <p style={{ fontSize: 14, opacity: 0.8, marginBottom: 20 }}>List them on Sahara — we'll review and connect them with adopters.</p>
              <Btn variant="amber" onClick={() => { setPage("list"); setShowListForm(true); }}>List an animal</Btn>
            </div>
          </section>
        </>
      )}

      {/* ═══ BROWSE ═══ */}
      {page === "browse" && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 20px" }}>
          <h2 style={{ ...serif, fontSize: 26, color: P.forest, marginBottom: 4 }}>Adopt a companion</h2>
          <p style={{ color: P.muted, fontSize: 14, marginBottom: 18 }}>{browseAnimals.length} animals available</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 180, position: "relative" }}>
              <Search size={15} style={{ position: "absolute", left: 12, top: 11, color: P.muted }} />
              <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Search name, breed, city..." style={{ width: "100%", padding: "10px 12px 10px 34px", borderRadius: 10, border: `1.5px solid ${P.border}`, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
            </div>
            {["All", "Dog", "Cat"].map(t => (
              <button key={t} onClick={() => setTypeFilter(t)} style={{ padding: "9px 16px", borderRadius: 10, border: `1.5px solid ${typeFilter === t ? P.forest : P.border}`, background: typeFilter === t ? P.forest : P.white, color: typeFilter === t ? P.white : P.charcoal, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>{t === "All" ? "All" : t + "s"}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270, 1fr))", gap: 20 }}>
            {browseAnimals.map(a => <AnimalCard key={a.id} animal={a} onView={setViewAnimal} onApply={setApplyAnimal} />)}
          </div>
          {browseAnimals.length === 0 && <div style={{ textAlign: "center", padding: 60, color: P.muted }}>No animals match your search.</div>}
        </section>
      )}

      {/* ═══ MATCH RESULTS ═══ */}
      {page === "results" && matchResults && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 20px" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✨</div>
            <h2 style={{ ...serif, fontSize: 28, color: P.forest, marginBottom: 8 }}>Your top matches</h2>
            <p style={{ color: P.muted, fontSize: 14, marginBottom: 16 }}>Based on your lifestyle, these companions are most compatible.</p>
            <Btn variant="secondary" size="sm" onClick={() => { setShowQuiz(true); setQuizStep(0); setQuizAnswers({}); setMatchResults(null); }}>Retake quiz</Btn>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270, 1fr))", gap: 20 }}>
            {matchResults.map(a => <AnimalCard key={a.id} animal={a} onView={setViewAnimal} onApply={setApplyAnimal} />)}
          </div>
        </section>
      )}

      {/* ═══ LIST ═══ */}
      {page === "list" && (
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "28px 20px" }}>
          <h2 style={{ ...serif, fontSize: 26, color: P.forest, marginBottom: 4 }}>List an animal for adoption</h2>
          <p style={{ color: P.muted, fontSize: 14, marginBottom: 20 }}>Fill out the details. Our team reviews every submission before it goes live.</p>
          {showListForm ? (
            <div style={{ background: P.white, borderRadius: 16, padding: 24, border: `1px solid ${P.border}` }}>
              <AnimalForm isPublicListing onSave={handleListSubmit} onCancel={() => setShowListForm(false)} />
            </div>
          ) : (
            <div style={{ background: P.white, borderRadius: 16, padding: "40px 24px", textAlign: "center", border: `1px solid ${P.border}` }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
              <p style={{ color: P.muted, fontSize: 14, marginBottom: 20 }}>The form captures your details, the animal's info, health, temperament, and story.</p>
              <Btn onClick={() => setShowListForm(true)}><Plus size={16} /> Start listing</Btn>
            </div>
          )}
        </section>
      )}

      {/* ═══ LOGIN ═══ */}
      {page === "login" && !isAdmin && (
        <section style={{ maxWidth: 360, margin: "80px auto", padding: "0 20px", textAlign: "center" }}>
          <div style={{ background: P.white, borderRadius: 20, padding: "36px 28px", boxShadow: P.shadow, border: `1px solid ${P.border}` }}>
            <Shield size={28} color={P.forest} style={{ marginBottom: 12 }} />
            <h2 style={{ ...serif, fontSize: 22, color: P.forest, marginBottom: 6 }}>Admin access</h2>
            <p style={{ fontSize: 13, color: P.muted, marginBottom: 20 }}>Enter PIN to manage the platform</p>
            <input value={pinInput} onChange={e => { setPinInput(e.target.value); setPinError(false); }} onKeyDown={e => e.key === "Enter" && tryLogin()} type="password" placeholder="PIN" maxLength={8}
              style={{ width: "100%", padding: "12px", borderRadius: 10, border: `1.5px solid ${pinError ? P.red : P.border}`, fontSize: 20, textAlign: "center", letterSpacing: 8, outline: "none", boxSizing: "border-box" }} />
            {pinError && <div style={{ color: P.red, fontSize: 13, marginTop: 6 }}>Incorrect PIN</div>}
            <Btn style={{ width: "100%", marginTop: 14, justifyContent: "center" }} onClick={tryLogin}>Enter</Btn>
          </div>
        </section>
      )}

      {/* ═══ ADMIN ═══ */}
      {page === "admin" && isAdmin && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <h2 style={{ ...serif, fontSize: 24, color: P.forest, margin: 0 }}>Admin panel</h2>
            <Btn variant="ghost" onClick={() => { setIsAdmin(false); setPinInput(""); setPage("home"); }}><LogOut size={14} /> Logout</Btn>
          </div>
          <Tabs active={adminTab} onChange={setAdminTab} tabs={[
            { id: "animals", label: "Animals", count: animals.length },
            { id: "listings", label: "Listings", count: listings.filter(l => l.status === "submitted").length },
            { id: "apps", label: "Applications", count: applications.length },
          ]} />

          {adminTab === "animals" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 14, color: P.muted }}>{animals.length} animals</span>
                <Btn size="sm" onClick={() => setEditAnimal("new")}><Plus size={14} /> Add</Btn>
              </div>
              {animals.map(a => (
                <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: P.white, borderRadius: 12, border: `1px solid ${P.border}`, marginBottom: 8 }}>
                  <div style={{ fontSize: 24 }}>{a.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{a.name} <span style={{ fontWeight: 400, color: P.muted, fontSize: 13 }}>· {a.breed} · {a.city}</span></div>
                    <div style={{ fontSize: 12, color: P.muted }}>{a.type} · {a.age}y · {a.gender} · {a.shelter || "—"}</div>
                  </div>
                  <StatusBadge status={a.status} />
                  <Btn variant="ghost" size="sm" onClick={() => setEditAnimal(a)}><Edit3 size={14} /></Btn>
                  <Btn variant="ghost" size="sm" onClick={() => handleDeleteAnimal(a.id)} style={{ color: P.red }}><Trash2 size={14} /></Btn>
                </div>
              ))}
            </div>
          )}

          {adminTab === "listings" && (
            <div>
              {listings.length === 0 ? <div style={{ textAlign: "center", padding: 48, color: P.muted }}>No listings submitted yet.</div> :
                listings.map(l => (
                  <div key={l.id} style={{ padding: 14, background: P.white, borderRadius: 14, border: `1px solid ${P.border}`, marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <div><span style={{ fontWeight: 600 }}>{l.name}</span><span style={{ color: P.muted, fontSize: 13 }}> · {l.breed} · {l.city}</span></div>
                      <StatusBadge status={l.status} />
                    </div>
                    <div style={{ fontSize: 13, color: P.muted, marginBottom: 6 }}>By: {l.listerName} · {l.listerPhone}</div>
                    {l.reasonForListing && <div style={{ fontSize: 13, color: P.muted, marginBottom: 6 }}>Reason: {l.reasonForListing}</div>}
                    <div style={{ fontSize: 13, color: P.muted, fontStyle: "italic", marginBottom: 8 }}>"{l.story?.substring(0, 120)}..."</div>
                    {l.status === "submitted" && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <Btn size="sm" onClick={() => handleApproveListing(l)}><Check size={14} /> Approve</Btn>
                        <Btn size="sm" variant="danger" onClick={() => saveLi(listings.map(x => x.id === l.id ? { ...x, status: "rejected" } : x))}><X size={14} /> Reject</Btn>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}

          {adminTab === "apps" && (
            <div>
              {applications.length === 0 ? <div style={{ textAlign: "center", padding: 48, color: P.muted }}>No applications yet.</div> :
                applications.map(app => <AppRow key={app.id} app={app} animals={animals} onUpdate={handleUpdateApp} />)}
            </div>
          )}
        </section>
      )}

      {/* ═══ QUIZ MODAL ═══ */}
      {showQuiz && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: P.white, borderRadius: 24, maxWidth: 500, width: "100%", overflow: "hidden", position: "relative" }}>
            <button onClick={() => { setShowQuiz(false); setQuizStep(0); setQuizAnswers({}); }} style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.06)", border: "none", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 10 }}><X size={16} /></button>
            <div style={{ height: 4, background: P.border }}><div style={{ height: 4, background: P.forest, width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`, transition: "width 0.4s", borderRadius: 2 }} /></div>
            <div style={{ padding: "36px 32px 32px" }}>
              <div style={{ fontSize: 13, color: P.muted, marginBottom: 6 }}>{quizStep + 1} / {QUIZ_QUESTIONS.length}</div>
              <h3 style={{ ...serif, fontSize: 22, color: P.forest, marginBottom: 24, lineHeight: 1.3 }}>{QUIZ_QUESTIONS[quizStep].q}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {QUIZ_QUESTIONS[quizStep].opts.map(o => (
                  <button key={o} onClick={() => handleQuizAnswer(QUIZ_QUESTIONS[quizStep].id, o)}
                    style={{ padding: "13px 18px", borderRadius: 12, border: `2px solid ${quizAnswers[QUIZ_QUESTIONS[quizStep].id] === o ? P.forest : P.border}`, background: quizAnswers[QUIZ_QUESTIONS[quizStep].id] === o ? `${P.forest}08` : P.white, fontSize: 14, textAlign: "left", cursor: "pointer", fontWeight: quizAnswers[QUIZ_QUESTIONS[quizStep].id] === o ? 600 : 400 }}>{o}</button>
                ))}
              </div>
              {quizStep > 0 && <button onClick={() => setQuizStep(quizStep - 1)} style={{ marginTop: 16, background: "none", border: "none", color: P.muted, cursor: "pointer", fontSize: 13 }}>← Back</button>}
            </div>
          </div>
        </div>
      )}

      {/* VIEW ANIMAL MODAL */}
      <Modal open={!!viewAnimal} onClose={() => setViewAnimal(null)} title={viewAnimal?.name || ""} wide>
        {viewAnimal && (
          <div>
            <div style={{ display: "flex", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
              <div style={{ width: 140, height: 140, borderRadius: 16, background: `linear-gradient(135deg, ${viewAnimal.type === "Dog" ? P.amber : P.sage}25, ${viewAnimal.type === "Dog" ? P.amber : P.sage}45)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, flexShrink: 0 }}>{viewAnimal.emoji}</div>
              <div style={{ flex: 1, minWidth: 220 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <h2 style={{ ...serif, fontSize: 26, margin: 0, color: P.forest }}>{viewAnimal.name}</h2>
                  <StatusBadge status={viewAnimal.status} />
                  {viewAnimal.matchScore != null && <Badge color={viewAnimal.matchScore >= 80 ? P.forest : P.amber}>{viewAnimal.matchScore}% match</Badge>}
                </div>
                <div style={{ fontSize: 14, color: P.muted, marginBottom: 10 }}>{viewAnimal.type} · {viewAnimal.breed} · {viewAnimal.gender} · {viewAnimal.age}y · {viewAnimal.size} · {viewAnimal.energy} energy</div>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {viewAnimal.vaccinated && <Badge color={P.forestLight}>Vaccinated</Badge>}
                  {viewAnimal.sterilized && <Badge color={P.forestLight}>Sterilized</Badge>}
                  {viewAnimal.kidsOk && <Badge color={P.amber}>Kids OK</Badge>}
                  {viewAnimal.dogsOk && <Badge color={P.amber}>Dogs OK</Badge>}
                  {viewAnimal.catsOk && <Badge color={P.amber}>Cats OK</Badge>}
                  {viewAnimal.apartmentOk && <Badge color={P.lavender}>Apt OK</Badge>}
                  {viewAnimal.specialNeeds && <Badge color={P.rose}>Special needs</Badge>}
                </div>
                <div style={{ fontSize: 13, color: P.muted, marginTop: 8 }}><MapPin size={12} style={{ verticalAlign: -1 }} /> {viewAnimal.city}{viewAnimal.shelter ? ` · ${viewAnimal.shelter}` : ""}</div>
              </div>
            </div>
            <div style={{ padding: 16, background: P.warmBg, borderRadius: 12, marginBottom: 14, borderLeft: `4px solid ${P.sage}` }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Their story</div>
              <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0 }}>{viewAnimal.story}</p>
            </div>
            {viewAnimal.medical && (
              <div style={{ padding: 16, background: `${P.lavender}08`, borderRadius: 12, marginBottom: 14, borderLeft: `4px solid ${P.lavender}` }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Medical history</div>
                <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0, color: P.muted }}>{viewAnimal.medical}</p>
              </div>
            )}
            {viewAnimal.status === "available" && (
              <Btn size="lg" style={{ width: "100%", justifyContent: "center" }} onClick={() => { setViewAnimal(null); setApplyAnimal(viewAnimal); }}>
                <Heart size={16} /> Apply to adopt {viewAnimal.name}
              </Btn>
            )}
          </div>
        )}
      </Modal>

      {/* EDIT ANIMAL MODAL */}
      <Modal open={!!editAnimal} onClose={() => setEditAnimal(null)} title={editAnimal === "new" ? "Add animal" : `Edit ${editAnimal?.name || ""}`} wide>
        {editAnimal && <AnimalForm initial={editAnimal === "new" ? null : editAnimal} onSave={handleSaveAnimal} onCancel={() => setEditAnimal(null)} />}
      </Modal>

      {/* ADOPT APP MODAL */}
      <Modal open={!!applyAnimal} onClose={() => setApplyAnimal(null)} title="Adoption application" wide>
        {applyAnimal && <AdoptionAppForm animal={applyAnimal} onSubmit={handleAdoptSubmit} onCancel={() => setApplyAnimal(null)} />}
      </Modal>

      <footer style={{ padding: "20px", textAlign: "center", borderTop: `1px solid ${P.border}`, color: P.muted, fontSize: 12, marginTop: 32 }}>
        <span style={{ ...serif, color: P.forest, fontSize: 14 }}>Sahara</span> · Helping every rescued animal find the right forever home
      </footer>
    </div>
  );
}
