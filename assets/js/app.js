
const state = {
  site: {
    name: "VOTRE NOM",
    role: "Backend Developer · AI Creator · Web Entrepreneur",
    headline: "Je transforme des idées en expériences web qui marquent.",
    intro: "Je conçois des architectures backend solides, des interfaces frontend modernes et des contenus visuels créés avec l’IA.",
    email: "votre@email.com",
    whatsapp: "",
    location: "Afrique francophone"
  },
  skills: ["HTML5","CSS3","JavaScript","Backend","API REST","Bases de données","UI/UX","IA générative","VEO / vidéo IA","Automatisation"],
  projects: [
    {title:"Plateforme web",desc:"Application web moderne avec architecture frontend/backend et expérience responsive.",tags:["JavaScript","API","Backend"],image:""},
    {title:"AI Creator Studio",desc:"Création de contenus et vidéos publicitaires avec des workflows IA.",tags:["IA","Vidéo","Création"],image:""},
    {title:"Business digital",desc:"Solution orientée conversion pour présenter une offre et générer des demandes.",tags:["Landing page","Conversion"],image:""},
    {title:"Projet sur mesure",desc:"Développement d'une solution personnalisée selon les besoins du client.",tags:["Sur mesure","Web"],image:""}
  ],
  offers: [
    {title:"Site vitrine premium",price:"À partir de 75 000 FCFA",desc:"Un site rapide, responsive et conçu pour présenter votre activité.",features:["Design premium","Responsive mobile","SEO de base","Mise en ligne"]},
    {title:"Application web",price:"Sur devis",desc:"Une application pensée autour de votre besoin métier.",features:["Frontend","Backend & API","Base de données","Déploiement"]},
    {title:"Création IA",price:"Sur devis",desc:"Création de contenus visuels et vidéos publicitaires avec l'IA.",features:["Concept créatif","Prompts professionnels","Vidéos IA","Optimisation publicitaire"]}
  ]
};

async function loadContent(){
  try{
    const r=await fetch("content/site.json",{cache:"no-store"});
    if(r.ok){const remote=await r.json(); Object.assign(state,remote);}
  }catch(e){}
}
const path=location.pathname.split("/").pop() || "index.html";
const page = path==="index.html" || path==="" ? "home" : path.replace(".html","");
function nav(){
 return `<header class="nav"><div class="container nav-inner">
 <a class="logo" href="index.html">${state.site.name}<span>.</span></a>
 <button class="menu" aria-label="Menu">☰</button>
 <nav class="nav-links">
 <a href="index.html">Accueil</a><a href="portfolio.html">Portfolio</a><a href="services.html">Services</a><a href="commande.html">Commander</a><a href="contact.html">Contact</a>
 </nav><a class="btn btn-primary" href="commande.html">Un projet ?</a></div></header>`;
}
function footer(){return `<footer class="footer"><div class="container footer-inner"><span>© ${new Date().getFullYear()} ${state.site.name}. Tous droits réservés.</span><span>Backend · Frontend IA · Web Business</span></div></footer>`}
function projectCard(p){return `<article class="card project reveal"><div class="project-media">${p.image?`<img src="${p.image}" alt="${p.title}" loading="lazy">`:`<div style="font-family:'Space Grotesk';font-size:1.5rem;color:#7c5cff">PROJECT / AI</div>`}</div><div class="project-body"><h3>${p.title}</h3><p>${p.desc}</p><div class="project-meta">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div></div></article>`}
function offerCard(o,i){return `<article class="card ${i===1?"featured":""} reveal"><div class="eyebrow">${i===1?"Populaire":"Service"}</div><h3>${o.title}</h3><div class="price">${o.price}</div><p>${o.desc}</p><ul class="list">${o.features.map(x=>`<li>${x}</li>`).join("")}</ul><a class="btn ${i===1?"btn-primary":"btn-secondary"}" href="commande.html?offre=${encodeURIComponent(o.title)}">Choisir</a></article>`}
function layout(content){document.getElementById("app").innerHTML=nav()+`<main>${content}</main>`+footer(); bind()}
function home(){
 layout(`<section class="hero"><div class="grid-bg"></div><div class="container hero-grid">
 <div class="reveal"><div class="badge"><span class="dot"></span> Disponible pour de nouveaux projets</div><h1>${state.site.headline}</h1><p>${state.site.intro}</p><div class="actions"><a class="btn btn-primary" href="portfolio.html">Voir mon portfolio →</a><a class="btn btn-secondary" href="commande.html">Passer une commande</a></div>
 <div class="stats"><div class="stat"><div class="counter">01</div><span>Backend & API</span></div><div class="stat"><div class="counter">02</div><span>Frontend moderne</span></div><div class="stat"><div class="counter">03</div><span>Création IA</span></div></div></div>
 <div class="visual reveal"><div class="code-card"><div class="codebar"><i></i><i></i><i></i></div><div class="code-line w90"></div><div class="code-line w60"></div><div class="code-line w80"></div><div class="code-line w45"></div><div class="code-line w90"></div><div class="code-line w60"></div><div class="code-line w80"></div></div></div>
 </div></section>
 <section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">Expertise</div><h2>Du code. De l'IA. Du business.</h2></div><p>Une approche orientée résultat : performance technique, design moderne et création de solutions qui servent réellement votre activité.</p></div>
 <div class="cards">${["Backend & API","Frontend & UI","AI Creator"].map((x,i)=>`<article class="card reveal"><div class="icon">${["⌘","◈","✦"][i]}</div><h3>${x}</h3><p>${["Architecture backend, API, logique métier et intégration de services.","Interfaces rapides, responsives, animées et pensées pour l'expérience utilisateur.","Création de contenus, vidéos et workflows créatifs avec l'intelligence artificielle."][i]}</p></article>`).join("")}</div></div></section>
 <section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">Sélection</div><h2>Quelques projets</h2></div><a class="btn btn-secondary" href="portfolio.html">Tout voir →</a></div><div class="projects">${state.projects.slice(0,4).map(projectCard).join("")}</div></div></section>
 <section class="section"><div class="container"><div class="cta reveal"><div><div class="eyebrow">Votre idée, mon expertise</div><h2>Construisons quelque chose d'utile.</h2></div><a class="btn btn-primary" href="commande.html">Démarrer un projet →</a></div></div></section>`);
}
function portfolio(){
 layout(`<section class="section" style="padding-top:150px"><div class="container"><div class="section-head"><div><div class="eyebrow">Portfolio</div><h2>Mes réalisations & compétences</h2></div><p>Un aperçu de mon univers technique, créatif et entrepreneurial.</p></div><div class="skills">${state.skills.map(s=>`<span class="skill">${s}</span>`).join("")}</div><div class="projects" style="margin-top:35px">${state.projects.map(projectCard).join("")}</div></div></section>`);
}
function services(){
 layout(`<section class="section" style="padding-top:150px"><div class="container"><div class="section-head"><div><div class="eyebrow">Services</div><h2>Des offres claires, orientées résultats.</h2></div><p>Choisissez une prestation ou demandez une solution personnalisée.</p></div><div class="offer-grid">${state.offers.map(offerCard).join("")}</div></div></section>`);
}
function commande(){
 const selected=new URLSearchParams(location.search).get("offre")||"";
 layout(`<section class="section" style="padding-top:150px"><div class="container"><div class="section-head"><div><div class="eyebrow">Commande</div><h2>Parlons de votre projet.</h2></div><p>Remplissez ce formulaire. Votre messagerie s'ouvrira avec une demande déjà structurée.</p></div><form class="form card" id="orderForm"><div class="field"><label>Nom et prénom *</label><input id="name" required placeholder="Votre nom complet"></div><div class="field"><label>Email *</label><input id="email" type="email" required placeholder="vous@email.com"></div><div class="field"><label>Offre</label><select id="offer">${state.offers.map(o=>`<option ${o.title===selected?"selected":""}>${o.title}</option>`).join("")}</select></div><div class="field"><label>Décrivez votre besoin</label><textarea id="message" placeholder="Objectif, délai, fonctionnalités, budget indicatif..."></textarea></div><button class="btn btn-primary" type="submit">Envoyer ma demande →</button></form></div></section>`);
 document.getElementById("orderForm").addEventListener("submit",e=>{e.preventDefault();const n=document.getElementById("name").value,em=document.getElementById("email").value,o=document.getElementById("offer").value,m=document.getElementById("message").value;const subject=encodeURIComponent("Nouvelle demande — "+o);const body=encodeURIComponent(`Nom : ${n}\\nEmail : ${em}\\nOffre : ${o}\\n\\nProjet :\\n${m}`);location.href=`mailto:${state.site.email}?subject=${subject}&body=${body}`;toast("Votre client de messagerie va s'ouvrir.");});
}
function contact(){
 layout(`<section class="section" style="padding-top:150px"><div class="container"><div class="section-head"><div><div class="eyebrow">Contact</div><h2>Un projet ? Écrivez-moi.</h2></div><p>${state.site.email}</p></div><div class="cards"><article class="card reveal"><div class="icon">✉</div><h3>Email</h3><p>${state.site.email}</p><a class="btn btn-secondary" style="margin-top:18px" href="mailto:${state.site.email}">M'écrire</a></article><article class="card reveal"><div class="icon">⌁</div><h3>Localisation</h3><p>${state.site.location}</p></article><article class="card reveal"><div class="icon">↗</div><h3>Collaboration</h3><p>Développement web, création IA, automatisation et projets digitaux.</p><a class="btn btn-primary" style="margin-top:18px" href="commande.html">Passer commande</a></article></div></div></section>`);
}
function toast(msg){const t=document.querySelector(".toast")||Object.assign(document.body.appendChild(document.createElement("div")),{className:"toast"});t.textContent=msg;t.style.display="block";setTimeout(()=>t.style.display="none",3500)}
function bind(){
 document.querySelector(".menu")?.addEventListener("click",()=>document.querySelector(".nav-links").classList.toggle("open"));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.08});
 document.querySelectorAll(".reveal").forEach(x=>io.observe(x));
}
(async()=>{await loadContent(); if(page==="home")home(); else if(page==="portfolio")portfolio(); else if(page==="services")services(); else if(page==="commande")commande(); else if(page==="contact")contact(); else home()})();
