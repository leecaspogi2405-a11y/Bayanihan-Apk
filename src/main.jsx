import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, AlertTriangle, ArrowRight, Bell, Check, CheckCircle2, ChevronRight,
  ClipboardCheck, Contact, Download, HeartPulse, Home, Info, MapPin, Menu,
  Phone, Plus, ShieldCheck, Sparkles, Users, X, Zap
} from "lucide-react";
import "./style.css";

const defaultChecklist = [
  { id: "water", title: "Drinking water", detail: "At least 3 days of safe drinking water", category: "Essentials" },
  { id: "food", title: "Ready-to-eat food", detail: "Canned or packed food and a manual opener", category: "Essentials" },
  { id: "light", title: "Flashlight and spare batteries", detail: "Keep them together and easy to reach", category: "Essentials" },
  { id: "power", title: "Charged power bank", detail: "Include the right charging cable", category: "Essentials" },
  { id: "firstaid", title: "First-aid kit and personal medicines", detail: "Check expiry dates regularly", category: "Health" },
  { id: "documents", title: "Copies of important documents", detail: "Place in a waterproof pouch", category: "Documents" },
  { id: "cash", title: "Small bills and coins", detail: "ATMs and digital payments may be unavailable", category: "Essentials" },
  { id: "clothes", title: "Clothes, hygiene items, and masks", detail: "Pack for each family member", category: "Personal" },
  { id: "whistle", title: "Whistle and basic tools", detail: "For signaling and simple needs", category: "Safety" },
  { id: "pets", title: "Pet supplies, if needed", detail: "Food, leash, carrier, and records", category: "Personal" }
];
const defaultContacts = [
  { id: "911", name: "National emergency hotline", phone: "911", note: "Verify local availability and service coverage." },
  { id: "family", name: "Family contact", phone: "", note: "Add a trusted person your family can reach." }
];
const guides = [
  { title: "Earthquake", icon: "〰️", color: "coral", steps: ["DROP to your hands and knees.", "COVER your head and neck under sturdy furniture if possible.", "HOLD ON until shaking stops; stay away from glass.", "When safe, check for injuries and follow official local instructions."] },
  { title: "Typhoon and flooding", icon: "🌧️", color: "blue", steps: ["Monitor official PAGASA and local government advisories.", "Charge phones and prepare your go-bag early.", "Move to higher ground when instructed; never walk or drive through floodwater.", "Switch off electricity only if it is safe to do so."] },
  { title: "Fire", icon: "🔥", color: "amber", steps: ["Alert people nearby and leave immediately.", "Use stairs, not elevators; stay low if there is smoke.", "Do not re-enter a burning building.", "Call emergency services when safe."] },
  { title: "Severe bleeding", icon: "🩹", color: "green", steps: ["Call emergency services or ask someone to call.", "Apply firm, direct pressure with clean cloth or gauze.", "Keep pressure on the wound; do not repeatedly lift the dressing to check.", "Follow dispatcher instructions and seek urgent medical care."] }
];
const load = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
function App() {
  const [tab, setTab] = useState("Home");
  const [checked, setChecked] = useState(() => load("br-checklist", []));
  const [contacts, setContacts] = useState(() => load("br-contacts", defaultContacts));
  const [family, setFamily] = useState(() => load("br-family", { meeting: "", outOfArea: "", address: "", notes: "" }));
  const [showContact, setShowContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", phone: "", note: "" });
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [toast, setToast] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  useEffect(() => { localStorage.setItem("br-checklist", JSON.stringify(checked)); }, [checked]);
  useEffect(() => { localStorage.setItem("br-contacts", JSON.stringify(contacts)); }, [contacts]);
  useEffect(() => { localStorage.setItem("br-family", JSON.stringify(family)); }, [family]);
  useEffect(() => {
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(() => {});
  }, []);
  const progress = Math.round((checked.length / defaultChecklist.length) * 100);
  const notify = (message) => { setToast(message); setTimeout(() => setToast(""), 2400); };
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify({ checked, contacts, family, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "bayanihan-ready-backup.json"; a.click(); URL.revokeObjectURL(url);
    notify("Backup prepared");
  };
  const navItems = [
    { name: "Home", icon: Home }, { name: "Go-bag", icon: ClipboardCheck },
    { name: "Family plan", icon: Users }, { name: "Safety guide", icon: HeartPulse }, { name: "Contacts", icon: Contact }
  ];
  const navigate = name => { setTab(name); setShowMenu(false); setSelectedGuide(null); };
  return <div className="app-shell">
    <aside className={`sidebar ${showMenu ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark"><ShieldCheck size={23}/></div><div><strong>Bayanihan</strong><span>READY PH</span></div><button className="icon-btn mobile-close" onClick={() => setShowMenu(false)} aria-label="Close menu"><X size={19}/></button></div>
      <div className="sidebar-label">PREPAREDNESS</div>
      <nav>{navItems.map(({name, icon: Icon}) => <button key={name} className={`nav-item ${tab === name ? "active" : ""}`} onClick={() => navigate(name)}><Icon size={19}/><span>{name}</span>{name === "Go-bag" && <span className="nav-count">{checked.length}/{defaultChecklist.length}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="offline-pill"><span className="online-dot"></span><div><b>Offline-ready</b><small>Your data stays on this device</small></div></div><button className="nav-item" onClick={exportBackup}><Download size={18}/><span>Export backup</span></button></div>
    </aside>
    {showMenu && <div className="scrim" onClick={() => setShowMenu(false)} />}
    <main className="main-content">
      <header className="topbar"><button className="icon-btn mobile-menu" onClick={() => setShowMenu(true)} aria-label="Open menu"><Menu size={21}/></button><div className="breadcrumb">Bayanihan Ready <ChevronRight size={15}/><span>{tab}</span></div><div className="topbar-right"><span className="offline-label"><span className="online-dot"></span> Works offline</span><div className="avatar">PH</div></div></header>
      <div className="page">
        {tab === "Home" && <><section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR FAMILY'S SAFETY COMPANION</div><h1>Ready today.<br/><span>Safer tomorrow.</span></h1><p className="subhead">Small steps now can make a big difference when an emergency happens.</p></div><div className="welcome-illustration"><div className="sun"></div><div className="hill hill-back"></div><div className="hill hill-front"></div><div className="house">⌂</div><div className="illustration-badge"><ShieldCheck size={17}/> Prepared together</div></div></section>
          <section className="alert-banner"><div className="alert-icon"><AlertTriangle size={21}/></div><div><b>Be informed. Stay calm.</b><p>Follow official advisories from your local government and relevant agencies. This app is a preparation aid, not an emergency dispatch service.</p></div><Info size={19} className="alert-info"/></section>
          <div className="section-heading"><div><h2>Your readiness snapshot</h2><p>Build your emergency plan one step at a time.</p></div><button className="text-button" onClick={() => navigate("Go-bag")}>View checklist <ArrowRight size={16}/></button></div>
          <section className="stats-grid"><div className="stat-card progress-card"><div className="stat-top"><span>Go-bag checklist</span><div className="stat-icon mint"><ClipboardCheck size={19}/></div></div><div className="stat-number">{progress}<small>%</small></div><div className="progress-track"><div style={{width:`${progress}%`}}></div></div><p>{checked.length} of {defaultChecklist.length} essentials checked</p><button className="card-link" onClick={() => navigate("Go-bag")}>Continue checklist <ArrowRight size={15}/></button></div>
          <div className="stat-card"><div className="stat-top"><span>Family plan</span><div className="stat-icon lavender"><Users size={19}/></div></div><div className="stat-number">{[family.meeting, family.outOfArea, family.address].filter(v => v.trim()).length}<small>/3</small></div><p className="stat-desc">Key details added to your plan</p><button className="card-link" onClick={() => navigate("Family plan")}>Complete your plan <ArrowRight size={15}/></button></div>
          <div className="stat-card"><div className="stat-top"><span>Emergency contacts</span><div className="stat-icon peach"><Phone size={19}/></div></div><div className="stat-number">{contacts.filter(c => c.phone.trim()).length}<small> saved</small></div><p className="stat-desc">Keep important numbers accessible</p><button className="card-link" onClick={() => navigate("Contacts")}>Manage contacts <ArrowRight size={15}/></button></div></section>
          <div className="section-heading guide-heading"><div><h2>Quick safety guides</h2><p>Remember the basics for common emergencies.</p></div><button className="text-button" onClick={() => navigate("Safety guide")}>All guides <ArrowRight size={16}/></button></div>
          <section className="guide-grid">{guides.slice(0,3).map(g => <button className="guide-card" key={g.title} onClick={() => {setSelectedGuide(g); setTab("Safety guide");}}><div className={`guide-emoji ${g.color}`}>{g.icon}</div><div className="guide-card-copy"><b>{g.title}</b><span>Review safety steps</span></div><ChevronRight size={17}/></button>)}</section>
          <footer className="footer-note"><ShieldCheck size={16}/><span>Made for preparedness. Your saved details stay on your device.</span></footer>
        </>}
        {tab === "Go-bag" && <><div className="page-title"><div className="eyebrow">PACK SMART</div><h1>Emergency go-bag</h1><p>Use this checklist to prepare supplies for your household. Adjust it for children, older adults, pets, and medical needs.</p></div><div className="checklist-summary"><div><b>{checked.length} of {defaultChecklist.length} essentials ready</b><span>Keep supplies accessible and check them regularly.</span></div><div className="big-progress">{progress}%</div></div><div className="progress-track large"><div style={{width:`${progress}%`}}></div></div><div className="checklist-groups">{["Essentials","Health","Documents","Personal","Safety"].map(group => <section key={group} className="check-group"><h3>{group}</h3>{defaultChecklist.filter(i=>i.category===group).map(item=><label className={`check-row ${checked.includes(item.id)?"checked":""}`} key={item.id}><input type="checkbox" checked={checked.includes(item.id)} onChange={e=>setChecked(old=>e.target.checked?[...old,item.id]:old.filter(id=>id!==item.id))}/><span className="custom-check"><Check size={14}/></span><span className="check-copy"><b>{item.title}</b><small>{item.detail}</small></span></label>)}</section>)}</div><button className="secondary-btn" onClick={()=>{setChecked([]);notify("Checklist reset")}}>Reset checklist</button></>}
        {tab === "Family plan" && <><div className="page-title"><div className="eyebrow">PLAN TOGETHER</div><h1>Family communication plan</h1><p>Agree on meeting places and a contact outside your area before an emergency.</p></div><div className="form-card"><div className="form-intro"><div className="stat-icon lavender"><Users size={20}/></div><div><h2>Your household plan</h2><p>Saved automatically on this device only.</p></div></div><label className="field-label">Meeting place near home<input value={family.meeting} onChange={e=>setFamily({...family,meeting:e.target.value})} placeholder="e.g. barangay covered court"/></label><label className="field-label">Out-of-area contact<input value={family.outOfArea} onChange={e=>setFamily({...family,outOfArea:e.target.value})} placeholder="Name and phone of trusted contact"/></label><label className="field-label">Home address / barangay<input value={family.address} onChange={e=>setFamily({...family,address:e.target.value})} placeholder="Address or barangay (optional)"/></label><label className="field-label">Special needs and notes<textarea rows="4" value={family.notes} onChange={e=>setFamily({...family,notes:e.target.value})} placeholder="Medicines, mobility needs, pet plan, alternate meeting point…"/></label><div className="privacy-note"><ShieldCheck size={17}/><span>Privacy tip: this plan is stored locally. Anyone with access to your unlocked device may be able to see it.</span></div><button className="primary-btn" onClick={()=>notify("Family plan saved on this device")}>Save plan <CheckCircle2 size={17}/></button></div></>}
        {tab === "Safety guide" && <><div className="page-title"><div className="eyebrow">KNOW WHAT TO DO</div><h1>Safety guides</h1><p>Short reminders for common emergencies. Follow local responders and official guidance first.</p></div>{selectedGuide ? <div className="form-card guide-detail"><button className="text-button" onClick={()=>setSelectedGuide(null)}>← All guides</button><div className={`guide-emoji large-emoji ${selectedGuide.color}`}>{selectedGuide.icon}</div><h2>{selectedGuide.title}</h2><ol>{selectedGuide.steps.map((s,i)=><li key={s}><span>{i+1}</span><p>{s}</p></li>)}</ol><div className="privacy-note"><Info size={17}/><span>This is general preparedness information, not a substitute for official instructions or professional medical care.</span></div></div> : <div className="safety-list">{guides.map(g=><button className="safety-row" key={g.title} onClick={()=>setSelectedGuide(g)}><div className={`guide-emoji ${g.color}`}>{g.icon}</div><div><b>{g.title}</b><p>{g.steps[0]}</p></div><ChevronRight size={18}/></button>)}</div>}<div className="resource-card"><div className="stat-icon peach"><Bell size={19}/></div><div><b>Keep up with official advisories</b><p>Check PAGASA, PHIVOLCS, NDRRMC, and your local government when connectivity is available. Save key instructions before severe weather.</p></div></div></>}
        {tab === "Contacts" && <><div className="page-title title-actions"><div><div className="eyebrow">PEOPLE TO REACH</div><h1>Emergency contacts</h1><p>Store important numbers for quick access, even when offline.</p></div><button className="primary-btn" onClick={()=>setShowContact(true)}><Plus size={17}/> Add contact</button></div><div className="contact-warning"><Info size={18}/><span>Emergency number availability can vary by area and network. Confirm local contacts in advance.</span></div><div className="contacts-list">{contacts.map(c=><div className="contact-card" key={c.id}><div className="contact-avatar"><Contact size={20}/></div><div className="contact-copy"><b>{c.name}</b><span>{c.phone || "No number added"}</span>{c.note && <small>{c.note}</small>}</div>{c.phone && <a className="call-btn" href={`tel:${encodeURIComponent(c.phone)}`} aria-label={`Call ${c.name}`}><Phone size={17}/></a>}{c.id !== "911" && c.id !== "family" && <button className="icon-btn delete-btn" onClick={()=>setContacts(old=>old.filter(x=>x.id!==c.id))} aria-label="Delete contact"><X size={17}/></button>}</div>)}</div>{showContact && <div className="modal-backdrop" onClick={()=>setShowContact(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h2>Add contact</h2><button className="icon-btn" onClick={()=>setShowContact(false)}><X size={19}/></button></div><label className="field-label">Contact name<input value={newContact.name} onChange={e=>setNewContact({...newContact,name:e.target.value})} placeholder="Name or service"/></label><label className="field-label">Phone number<input type="tel" value={newContact.phone} onChange={e=>setNewContact({...newContact,phone:e.target.value})} placeholder="Phone number"/></label><label className="field-label">Note<input value={newContact.note} onChange={e=>setNewContact({...newContact,note:e.target.value})} placeholder="Relationship or local service"/></label><button className="primary-btn full-btn" onClick={()=>{if(!newContact.name.trim()||!newContact.phone.trim()){notify("Enter a name and phone number");return;}setContacts(old=>[...old,{...newContact,id:Date.now().toString()}]);setNewContact({name:"",phone:"",note:""});setShowContact(false);notify("Contact added");}}>Save contact</button></div></div>}</>}
      </div>
      <nav className="bottom-nav">{navItems.map(({name,icon:Icon})=><button key={name} className={tab===name?"selected":""} onClick={()=>navigate(name)}><Icon size={19}/><span>{name==="Family plan"?"Family":name==="Safety guide"?"Guides":name==="Contacts"?"Contacts":name}</span></button>)}</nav>
    </main>
    {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
  </div>;
}
createRoot(document.getElementById("root")).render(<App />);
