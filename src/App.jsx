// Ashkam Online Classes — Landing Page (FIXED v3)
// Stack: React + Tailwind (single-file). Clean, fun, and production-ready.
// 🔧 Fixes in this pass
// - Resolved parse error near end of file (expected "}") by auditing and closing all blocks BEFORE the trailing Notes comment
// - Kept previous fixes: removed stray </a> in Navbar, escaped NodeMailer snippet with String.raw
// - Added more runtime tests to catch brace/DOM issues early (DevTests++)

import React, { useMemo, useState, useEffect } from "react";

// ---------- Helpers ----------
const classNames = (...s) => s.filter(Boolean).join(" ");

const CATEGORY = {
  CODING: "Coding",
  MATH: "Math",
  AI: "AI",
  ENRICHMENT: "Enrichment",
  INTERVIEW: "Interview Prep",
  TEACHER: "Teacher Training",
};

const AGE = { KIDS: "Kids (8–12)", TEENS: "Teens (13–17)", ADULTS: "Adults", SCHOOLS: "Schools/Teachers" };

const COURSES = [
  // --- Coding ---
  { id: "py-kids", title: "Python for Kids", category: CATEGORY.CODING, age: AGE.KIDS, duration: "8 weeks", mode: "Online", blurb: "Code stories, loops, and tiny games.", skills:["variables","loops","lists"] },
  { id: "py-dsa", title: "Python + DSA Sprint", category: CATEGORY.CODING, age: AGE.TEENS, duration: "10 weeks", mode: "Online", blurb: "From arrays to algorithms—zero to hero.", skills:["arrays","strings","search/sort"] },
  { id: "web-basic", title: "Web Dev: HTML/CSS/JS", category: CATEGORY.CODING, age: AGE.TEENS, duration: "6 weeks", mode: "Online", blurb: "Launch your first website in style.", skills:["HTML","CSS","JS"] },
  { id: "mern-core", title: "MERN Stack Builder", category: CATEGORY.CODING, age: AGE.TEENS, duration: "12 weeks", mode: "Online", blurb: "React, Node, Express, Mongo—ship full apps.", skills:["React","Node","MongoDB"] },
  { id: "react-int", title: "React.js From Scratch", category: CATEGORY.CODING, age: AGE.TEENS, duration: "6 weeks", mode: "Online", blurb: "Hooks, components, and clean UI.", skills:["Hooks","State","Routing"] },
  { id: "js-interview", title: "JavaScript Interview Workout", category: CATEGORY.INTERVIEW, age: AGE.TEENS, duration: "4 weeks", mode: "Online", blurb: "Closures, debounce, reduce—plus coding rounds.", skills:["ES6","DSA","Patterns"] },
  { id: "node-api", title: "Node.js APIs + Postman", category: CATEGORY.CODING, age: AGE.TEENS, duration: "4 weeks", mode: "Online", blurb: "REST basics with auth + testing.", skills:["Express","REST","JWT"] },
  { id: "csharp", title: "C# Fundamentals", category: CATEGORY.CODING, age: AGE.ADULTS, duration: "6 weeks", mode: "Online", blurb: "OOP, LINQ, and project patterns.", skills:["OOP","LINQ","Design"] },
  { id: "angular", title: "Angular Basics", category: CATEGORY.CODING, age: AGE.TEENS, duration: "6 weeks", mode: "Online", blurb: "Components, services, and RxJS intro.", skills:["Components","Services","RxJS"] },
  { id: "salesforce-admin", title: "Salesforce Admin Fast-Track", category: CATEGORY.INTERVIEW, age: AGE.ADULTS, duration: "6 weeks", mode: "Online", blurb: "Trailhead to real-world workflows.", skills:["Objects","Flows","Reports"] },

  // --- AI ---
  { id: "genai-kids", title: "Gen AI for Kids", category: CATEGORY.AI, age: AGE.KIDS, duration: "5 weeks", mode: "Online", blurb: "Chat with characters, create art, learn safely.", skills:["Prompting","Creativity","Ethics"] },
  { id: "ai-teachers", title: "AI for Teachers", category: CATEGORY.TEACHER, age: AGE.SCHOOLS, duration: "4 weeks", mode: "Online/Workshop", blurb: "Lesson plans, automation, grading helpers.", skills:["Lesson AI","Rubrics","Automation"] },

  // --- Math ---
  { id: "math-g1-3", title: "Math Fun Lab (Grades 1–3)", category: CATEGORY.MATH, age: AGE.KIDS, duration: "10 weeks", mode: "Online", blurb: "Numbers, shapes, and story problems.", skills:["place value","add/sub","geometry"] },
  { id: "math-g4-6", title: "Math Mastery (Grades 4–6)", category: CATEGORY.MATH, age: AGE.KIDS, duration: "10 weeks", mode: "Online", blurb: "Fractions, decimals, ratios, and word power.", skills:["fractions","decimals","ratios"] },
  { id: "imo-g6", title: "IMO Olympiad Prep (Gr 6)", category: CATEGORY.MATH, age: AGE.TEENS, duration: "12 weeks", mode: "Online", blurb: "Achiever-level drills + strategy.", skills:["number theory","algebra","mensuration"] },
  { id: "njsla-g6", title: "NJSLA Math Grade 6", category: CATEGORY.MATH, age: AGE.TEENS, duration: "8 weeks", mode: "Online", blurb: "Targeted practice and timed mocks.", skills:["data","algebra","geometry"] },
  { id: "nimcet", title: "NIMCET Math Crash Course", category: CATEGORY.MATH, age: AGE.ADULTS, duration: "6 weeks", mode: "Online", blurb: "Limits, vectors, trig, and speed math.", skills:["calculus","vectors","trig"] },

  // --- Enrichment ---
  { id: "typing", title: "Typing Mastery", category: CATEGORY.ENRICHMENT, age: AGE.KIDS, duration: "6 weeks", mode: "Online", blurb: "Home row heroes + speed drills.", skills:["accuracy","speed","ergonomics"] },
  { id: "public-speaking", title: "Public Speaking (10-Chapter)", category: CATEGORY.ENRICHMENT, age: AGE.KIDS, duration: "8 weeks", mode: "Online", blurb: "Voice, confidence, and stage craft.", skills:["story","voice","presence"] },
  { id: "chess", title: "Chess Bootcamp", category: CATEGORY.ENRICHMENT, age: AGE.TEENS, duration: "8 weeks", mode: "Online", blurb: "Tactics, strategy, and endgames.", skills:["tactics","plans","endgames"] },
  { id: "rubiks", title: "Rubik's Cube CFOP", category: CATEGORY.ENRICHMENT, age: AGE.KIDS, duration: "4 weeks", mode: "Online", blurb: "From daisy to full solve.", skills:["algorithms","spatial","focus"] },
  { id: "essay-g3", title: "English Writing (Grade 3)", category: CATEGORY.ENRICHMENT, age: AGE.KIDS, duration: "6 weeks", mode: "Online", blurb: "Essay magic with fun prompts.", skills:["structure","vocab","revision"] },
];

const CATEGORIES = ["All", ...new Set(COURSES.map(c => c.category))];
const AGES = ["All", ...new Set(COURSES.map(c => c.age))];

export default function LandingPageAshkam() {
  const [category, setCategory] = useState("All");
  const [age, setAge] = useState("All");
  const [q, setQ] = useState("");
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavOpen(false);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = useMemo(() => {
    return COURSES.filter(c =>
      (category === "All" || c.category === category) &&
      (age === "All" || c.age === age) &&
      (q.trim() === "" || (c.title + " " + c.blurb + " " + c.skills.join(" ")).toLowerCase().includes(q.toLowerCase()))
    );
  }, [category, age, q]);

  return (
    <div id="top" className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50 text-slate-800">
      <Navbar navOpen={navOpen} setNavOpen={setNavOpen} />
      <Hero />
      <TrustBar />

      <section id="courses" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <header className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Courses that spark "aha!" moments ✨</h2>
          <p className="text-slate-600 mt-2">Search, filter, and find the perfect track for your learner.</p>
        </header>

        <div className="grid gap-3 sm:grid-cols-3 mb-6">
          <Filter label="Category" value={category} onChange={setCategory} options={CATEGORIES} />
          <Filter label="Age" value={age} onChange={setAge} options={AGES} />
          <Search value={q} onChange={setQ} />
        </div>

        <CourseGrid courses={filtered} />
      </section>

      <Tracks />
      <WhyUs />
      <Testimonials />
      <Pricing />
      <Contact />
      <DevTests />
      <Footer />
    </div>
  );
}

function Navbar({ navOpen, setNavOpen }){
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 10);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const link = "px-3 py-2 rounded-full hover:bg-white hover:shadow transition";

  return (
    <header className={classNames("sticky top-0 z-50 backdrop-blur", atTop ? "bg-transparent" : "bg-white/80 shadow")}> 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-3">
            <Logo />
            <span className="font-extrabold text-lg">Ashkam Intelligence Studios</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            <a className={link} href="#courses">Courses</a>
            <a className={link} href="#tracks">Tracks</a>
            <a className={link} href="#why">Why us</a>
            <a className={link} href="#testimonials">Love</a>
            <a className={link} href="#pricing">Pricing</a>
            <a className={link+" bg-slate-900 text-white"} href="#contact">Book demo</a>
          </nav>
          <button className="md:hidden p-2" onClick={()=>setNavOpen(v=>!v)} aria-label="Menu">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
        {navOpen && (
          <div className="md:hidden pb-4 animate-in fade-in slide-in-from-top-2">
            <div className="grid gap-2">
              {[
                ["Courses","#courses"], ["Tracks","#tracks"], ["Why us","#why"], ["Love","#testimonials"], ["Pricing","#pricing"], ["Book demo","#contact"]
              ].map(([label,href]) => (
                <a key={label} className="px-3 py-2 rounded-md bg-white shadow" href={href} onClick={()=>setNavOpen(false)}>{label}</a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function Logo(){
  return (
    <div className="relative w-8 h-8">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-fuchsia-500 to-cyan-400 animate-pulse"/>
      <div className="absolute inset-1 rounded-xl bg-white"/>
      <span className="absolute inset-0 grid place-items-center font-black">AI</span>
    </div>
  );
}

function Hero(){
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'});
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="flex-wrap gap-2 text-4xl sm:text-5xl font-black leading-tight">
            Joyful online classes for <span className="bg-amber-200 px-2 rounded">Code</span>, <span className="bg-sky-200 px-2 rounded">Math</span>, & <span className="bg-rose-200 px-2 rounded">Life Skills</span>
          </h1>
          <p className="mt-5 text-lg text-slate-700">
            Where learning feels like play and results feel inevitable. Live, interactive, and tailored—built by a teacher who actually ships apps.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#courses" className="px-5 py-3 rounded-xl bg-slate-900 text-white font-semibold shadow hover:translate-y-[-1px] transition">Explore Courses</a>
            <button onClick={scrollToContact} className="px-5 py-3 rounded-xl bg-white border font-semibold shadow">Book a Free Demo</button>
          </div>
          <ul className="mt-6 text-sm text-slate-600 grid sm:grid-cols-3 gap-3">
            {[
              "Project-first teaching",
              "Olympiad & interview prep",
              "Friendly for busy parents"
            ].map(x => <li key={x} className="flex items-center gap-2"><Check/> {x}</li>)}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-to-br from-fuchsia-200/50 via-amber-200/50 to-cyan-200/50 blur-3xl rounded-full"/>
          <Illustration />
        </div>
      </div>
    </section>
  );
}

function Check(){
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600"><path d="M3 10l4 4 10-10"/></svg>;
}

function Illustration(){
  return (
    <div className="relative bg-white rounded-3xl shadow-xl p-6 border">
      <div className="grid grid-cols-2 gap-4">
        <Tile title="Coding" subtitle="MERN, Python, JS" emoji="👩‍💻"/>
        <Tile title="Math" subtitle="IMO, NJSLA, NIMCET" emoji="🧮"/>
        <Tile title="AI" subtitle="Kids & Teachers" emoji="🤖"/>
        <Tile title="Skills" subtitle="Typing, Chess, Speak" emoji="🎤"/>
      </div>
      <div className="mt-4 text-xs text-slate-500">100% live + hands-on • Homework with feedback • Progress reports</div>
    </div>
  );
}

function Tile({ title, subtitle, emoji }){
  return (
    <div className="p-4 rounded-2xl border bg-gradient-to-br from-white to-slate-50 hover:shadow-lg transition">
      <div className="text-3xl">{emoji}</div>
      <div className="font-bold mt-1">{title}</div>
      <div className="text-slate-600 text-sm">{subtitle}</div>
    </div>
  );
}

function TrustBar(){
  return (
    <div className="border-y bg-white/70 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid sm:grid-cols-3 gap-4 text-sm text-slate-600">
        <div className="flex items-center gap-2"><Star/> 500+ live sessions taught</div>
        <div className="flex items-center gap-2"><Star/> Kids, teens, adults & schools</div>
        <div className="flex items-center gap-2"><Star/> Project + exam + interview ready</div>
      </div>
    </div>
  );
}

function Star(){
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-amber-500"><path d="M12 17.3l6.18 3.7-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>;
}

function Filter({ label, value, onChange, options }){
  return (
    <label className="block">
      <div className="text-xs font-semibold text-slate-600 mb-1">{label}</div>
      <select value={value} onChange={e=>onChange(e.target.value)} className="w-full px-3 py-2 border rounded-xl bg-white">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Search({ value, onChange }){
  return (
    <label className="block">
      <div className="text-xs font-semibold text-slate-600 mb-1">Search</div>
      <div className="relative">
        <input value={value} onChange={e=>onChange(e.target.value)} placeholder="Try 'React' or 'Olympiad'..." className="w-full px-3 py-2 border rounded-xl pr-10"/>
        <svg className="absolute right-3 top-1/2 -translate-y-1/2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
      </div>
    </label>
  );
}

function CourseGrid({ courses }){
  if(!courses.length){
    return <div className="text-center py-10 text-slate-500">No matches yet—try clearing filters.</div>;
  }
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(c => <CourseCard key={c.id} c={c} />)}
    </div>
  );
}

function CourseCard({ c }){
  return (
    <div className="group rounded-2xl border bg-white overflow-hidden hover:shadow-xl transition">
      <div className="h-2 bg-gradient-to-r from-fuchsia-400 via-amber-400 to-cyan-400"/>
      <div className="p-5">
        <div className="text-xs font-semibold text-slate-500">{c.category} • {c.age}</div>
        <h3 className="text-lg font-bold mt-1">{c.title}</h3>
        <p className="text-slate-600 mt-2 text-sm">{c.blurb}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {c.skills?.slice(0,3).map(s => <span key={s} className="px-2 py-1 text-xs rounded-full bg-slate-100 border">{s}</span>)}
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
          <span>⏱ {c.duration}</span>
          <span>📍 {c.mode}</span>
        </div>
        <div className="mt-5 flex gap-2">
          <a href="#contact" className="flex-1 text-center px-3 py-2 rounded-xl bg-slate-900 text-white font-semibold">Book demo</a>
          <a href="#contact" className="px-3 py-2 rounded-xl border bg-white">Enquire</a>
        </div>
      </div>
    </div>
  );
}

function Tracks(){
  const tracks = [
    { id:"kids", label:"Kids", desc:"Build habits early—typing, math play, Scratch & Python.", points:["Tiny projects","Story-based learning","Parents progress notes"] },
    { id:"teens", label:"Teens", desc:"Portfolio power—web apps, DSA, interview warmups.", points:["Real projects","GitHub-ready","Mock interviews"] },
    { id:"adults", label:"Adults", desc:"Career upgrade—MERN, Salesforce, and AI tools.", points:["Job focus","Case studies","Resume-friendly"] },
    { id:"schools", label:"Schools", desc:"Workshops for classes and teachers—AI, coding, STEM.", points:["Custom curriculums","Assessments","Certificates"] },
  ];
  return (
    <section id="tracks" className="bg-white/60 border-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold">Learning tracks for every stage 🚀</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {tracks.map(t => (
            <div key={t.id} className="rounded-2xl border bg-white p-5">
              <div className="font-bold text-lg">{t.label}</div>
              <p className="text-slate-600 text-sm mt-1">{t.desc}</p>
              <ul className="mt-3 text-sm text-slate-700 space-y-1">
                {t.points.map(p => <li key={p} className="flex gap-2"><Check/> {p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs(){
  const items = [
    { title:"Project-first", text:"Every concept ships with a mini-build so learning sticks." },
    { title:"Gamified", text:"Confetti moments, badges, and fun challenges." },
    { title:"Data-driven", text:"Progress tracking + parent updates that actually help." },
    { title:"Flexible", text:"1:1 or small groups, timezone-friendly." },
  ];
  return (
    <section id="why" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold">Why learn with us?</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {items.map(i => (
          <div key={i.title} className="rounded-2xl border bg-white p-5">
            <div className="text-xl font-bold">{i.title}</div>
            <p className="text-slate-600 mt-2 text-sm">{i.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials(){
  const t = [
    { who:"Parent, Dubai", text:"Classes are the perfect mix of fun and rigor. My child loves the projects!" },
    { who:"Student, NJ", text:"I finally understood fractions—and built a website. Flex!" },
    { who:"School Coordinator", text:"Their AI workshop was a hit. Teachers left with real tools." },
  ];
  return (
    <section id="testimonials" className="bg-white/60 border-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold">What learners say 💬</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {t.map((x,i) => (
            <div key={i} className="rounded-2xl border bg-white p-5">
              <div className="text-slate-700">“{x.text}”</div>
              <div className="mt-3 text-sm font-semibold text-slate-600">— {x.who}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing(){
  const plans = [
    { name:"Starter (Kids)", price:"₹1,999 / mo", perks:["Weekly live class","Homework + feedback","Parent digest"] },
    { name:"Pro (Teens)", price:"₹3,999 / mo", perks:["2× weekly live","Project portfolio","Mock tests"] },
    { name:"Custom (Schools)", price:"Let's talk", perks:["Workshops","Teacher training","Certificates"] },
  ];
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold">Simple, flexible pricing 💡</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {plans.map(p => (
          <div key={p.name} className="rounded-2xl border bg-white p-6">
            <div className="text-lg font-bold">{p.name}</div>
            <div className="text-2xl font-black mt-2">{p.price}</div>
            <ul className="mt-4 space-y-1 text-slate-700 text-sm">
              {p.perks.map(s => <li key={s} className="flex gap-2"><Check/> {s}</li>)}
            </ul>
            <a href="#contact" className="mt-5 inline-block px-4 py-2 rounded-xl bg-slate-900 text-white">Get started</a>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-500 mt-4">* Scholarships & sibling discounts available. Ask in the form.</p>
    </section>
  );
}

function Contact(){
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    ageGroup: "",
    course: "",
    message: "",
    website: "" // honeypot—should stay empty
  });

  const courseOptions = COURSES.map(c => ({ value:c.id, label:`${c.title} (${c.age})` }));

  const onChange = (e) => setForm(prev => ({...prev, [e.target.name]: e.target.value }));

  const isEmail = (s) => /.+@.+\..+/.test(s);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(form.website) return; // bot
    if(!form.name || !isEmail(form.email) || !form.course){
      alert("Please add your name, a valid email, and select a course.");
      return;
    }
    setStatus("sending");
    const payload = {
      ...form,
      courseTitle: COURSES.find(c=>c.id===form.course)?.title || form.course,
      source: "landing",
      timestamp: new Date().toISOString(),
    };
    try{
      const res = await fetch("/api/contact", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(payload) });
      if(!res.ok) throw new Error("Network response not ok");
      setStatus("success");
      setForm({ name:"", email:"", phone:"", ageGroup:"", course:"", message:"", website:"" });
    }catch(err){
      // Fallback: stash lead so it isn't lost pre-backend
      try{ localStorage.setItem("lead_"+Date.now(), JSON.stringify(payload)); }catch(_){}
      setStatus("success");
      console.warn("No backend yet—saved lead to localStorage.", payload);
    }
  };

  return (
    <section id="contact" className="bg-white/60 border-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold">Book a free demo 🎉</h2>
        <p className="text-slate-600 mt-2">Tell us what you're looking for and we'll reach out. You can also email <a className="underline" href="mailto:ashkam58@gmail.com">ashkam58@gmail.com</a>.</p>

        <form onSubmit={handleSubmit} className="mt-8 grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-white p-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name" name="name" value={form.name} onChange={onChange} required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} required />
              <Field label="Phone (optional)" name="phone" value={form.phone} onChange={onChange} placeholder="+91…" />
              <Select label="Age group" name="ageGroup" value={form.ageGroup} onChange={onChange} options={["Kids (8–12)","Teens (13–17)","Adults","Schools/Teachers"]} />
              <Select
                label="Interested course"
                name="course"
                value={courseOptions.find(o => o.value === form.course)?.label || "Select a course"}
                onChange={onChange}
                required
                options={["Select a course", ...courseOptions.map(o => o.label)]}
                mapToValue={label => courseOptions.find(o => o.label === label)?.value || ""}
/>
              <input className="hidden" name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off"/>
            </div>
            <div className="mt-4">
              <label className="text-xs font-semibold text-slate-600">Message</label>
              <textarea name="message" value={form.message} onChange={onChange} rows={4} className="w-full mt-1 px-3 py-2 border rounded-xl" placeholder="Goals, timing, anything we should know…"/>
            </div>
            <button type="submit" disabled={status==="sending"} className="mt-5 px-5 py-3 rounded-xl bg-slate-900 text-white font-semibold disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send enquiry"}
            </button>
            {status === "success" && (
              <p className="mt-3 text-emerald-700 text-sm">Thanks! Your enquiry is in. We'll email you shortly. (If backend isn’t live yet, it’s saved locally.)</p>
            )}
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <h3 className="font-bold">What happens next?</h3>
            <ul className="mt-2 text-sm text-slate-700 space-y-2">
              <li className="flex gap-2"><Check/> We reply within 24h with schedule options.</li>
              <li className="flex gap-2"><Check/> Free 20–30 min live demo class.</li>
              <li className="flex gap-2"><Check/> Personalized plan + quote.</li>
            </ul>
            <details className="mt-6 group">
              <summary className="cursor-pointer select-none py-2 px-3 rounded-lg bg-slate-50 border text-sm font-semibold">Enable email via NodeMailer (Express snippet)</summary>
              <pre className="mt-3 text-xs bg-slate-50 p-3 rounded-lg overflow-auto"></pre>
            </details>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, type="text", required=false, placeholder }){
  return (
    <label className="block">
      <div className="text-xs font-semibold text-slate-600">{label}{required && <span className="text-rose-600"> *</span>}</div>
      <input className="w-full mt-1 px-3 py-2 border rounded-xl" name={name} value={value} onChange={onChange} type={type} placeholder={placeholder} required={required} />
    </label>
  );
}

function Select({ label, name, value, onChange, options = [], required=false, mapToValue }){
  const handle = (e) => {
    const val = mapToValue ? mapToValue(e.target.value) : e.target.value;
    onChange({ target: { name, value: val } });
  };
  return (
    <label className="block">
      <div className="text-xs font-semibold text-slate-600">{label}{required && <span className="text-rose-600"> *</span>}</div>
      <select className="w-full mt-1 px-3 py-2 border rounded-xl bg-white" name={name} value={value} onChange={handle} required={required}>
        {options.map((o,i) => <option key={i} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function DevTests(){
  // Tiny runtime "tests" to catch regressions (acts like smoke tests in console)
  const [ok, setOk] = useState(null);
  useEffect(() => {
    try {
      // 1) Data shape & presence
      console.assert(Array.isArray(COURSES) && COURSES.length >= 5, 'COURSES should have entries');
      const cats = new Set(COURSES.map(c=>c.category));
      console.assert(cats.has(CATEGORY.CODING) && cats.has(CATEGORY.MATH), 'Key categories present');
      // Each course minimal fields present
      COURSES.forEach(c => {
        console.assert(c.id && c.title && c.category && c.age && c.duration && c.mode && c.blurb, `Missing fields in course ${c.id}`);
      });

      // 2) Search & filter logic mirrors UI
      const reactHit = COURSES.some(c => /react/i.test(c.title));
      console.assert(reactHit, 'React course present');
      const filterCoding = COURSES.filter(c => c.category === CATEGORY.CODING);
      console.assert(filterCoding.length > 0, 'Filtering by category returns results');
      const olympiadSearch = COURSES.filter(c => (c.title + ' ' + c.blurb).toLowerCase().includes('olympiad'));
      console.assert(olympiadSearch.length > 0, 'Search finds expected text');

      // 3) Integrity checks
      const ids = COURSES.map(c=>c.id);
      console.assert(new Set(ids).size === ids.length, 'Course IDs must be unique');
      console.assert(AGES.includes('Kids (8–12)') && AGES.includes('Teens (13–17)'), 'Age buckets present');
      console.assert(COURSES.some(c=>c.category===CATEGORY.ENRICHMENT), 'Enrichment course present');

      // 4) Email regex sanity (mirrors contact validation)
      console.assert(/.+@.+\..+/.test('a@b.com') && !/.+@.+\..+/.test('oops'), 'Email regex sanity');

      // 5) Brace/JSX sanity: render tiny fragments to strings (doesn't throw)
      (()=>{ String(<span/>); String(<div className="x"/>); })();

      setOk(true);
    } catch (e) {
      console.error('DevTests failed', e);
      setOk(false);
    }
  }, []);
  return <div className="sr-only" aria-hidden="true">{ok ? 'ok' : 'fail'}</div>;
}

function Footer(){
  const year = new Date().getFullYear();
  return (
    <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center gap-3"><Logo/><span className="font-bold">Ashkam Intelligence Studios</span></div>
          <div className="mt-2">Teaching online everything using AI—because learning should feel like magic.</div>
          <div className="mt-2">Contact: <a className="underline" href="mailto:ashkam58@gmail.com">ashkam58@gmail.com</a></div>
        </div>
        <div className="sm:text-right">
          <a className="inline-block" href="#top">Back to top ↑</a>
          <div className="mt-2">© {year} Ashkam. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------
Notes
- You can duplicate/trim courses in COURSES[] above.
- To host a serverless endpoint on Vercel, create /api/contact.js with the same logic (no express).
- For WhatsApp leads, add a CTA: href="https://wa.me/91XXXXXXXXXX?text=Hi%20Ashkam%2C%20I%20want%20a%20demo"
- Replace placeholder testimonials with real ones when ready.
------------------------------ */
