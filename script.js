{
const $ = id => document.getElementById(id);
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const racine = document.documentElement;

/* ---------- Contenu : modifiez les textes ici ---------- */
const experiences = [
  {lieu:'SINTEGR', ville:'Tamesna', role:"Stage d'application", date:'Juillet à septembre 2026',
   titre:"Enrobage de comprimés de compléments alimentaires",
   texte:"Développement d'un procédé d'enrobage, de la formulation au premier essai de faisabilité en turbine.",
   points:["Préparation d'une suspension d'enrobage à base d'eau.","Contrôle de la viscosité et correction du pH.","Construction d'un plan de huit essais et réalisation du premier."],
   outils:['Formulation',"Plan d'expériences",'Contrôle qualité']},
  {lieu:"ONEE, station de traitement des eaux", ville:'Midelt', role:"Stage d'initiation", date:'Août à septembre 2025',
   titre:"Analyse et optimisation du traitement de l'eau potable",
   texte:"Suivi de la qualité de l'eau brute et de l'eau traitée au laboratoire de la station.",
   points:["Analyses physico-chimiques et bactériologiques.","Jar Tests pour choisir les doses : 20 mg/L de sulfate d'aluminium et 0,12 mg/L de floculant.","Turbidité inférieure à 0,5 NTU après traitement."],
   outils:['Jar Test','Titrages','Turbidité','Bactériologie']},
  {lieu:"ENSAM, laboratoire Plastiques et Plasturgie", ville:'Meknès', role:"Stage d'initiation", date:'Juin à juillet 2025',
   titre:"Biocomposites polypropylène et poudre de fruit de cèdre",
   texte:"Étude d'un plastique chargé de 5 à 20 % de poudre végétale locale, de la préparation aux essais mécaniques.",
   points:["Plan de neuf essais au lieu de vingt-sept pour étudier les réglages de la presse à injecter.","Caractérisation : traction, dureté, densité, fluidité, microscopie et infrarouge.","Constat : un matériau plus rigide et plus dur, mais qui s'allonge moins."],
   outils:['NemrodW','Injection','FT-IR','Essais mécaniques']}
];
const formation = [
  {titre:"Cycle ingénieur d'État, Génie chimique et procédés", ecole:"Faculté des Sciences et Techniques d'Errachidia", date:'2024 à 2027', plus:'En cours'},
  {titre:'Licence Sciences et Techniques, Chimie appliquée', ecole:"Faculté des Sciences et Techniques d'Errachidia", date:'2023 à 2024', plus:'Major de promotion'},
  {titre:'DEUST Biologie, chimie et géologie', ecole:"Faculté des Sciences et Techniques d'Errachidia", date:'2021 à 2023', plus:'Major de promotion'},
  {titre:'Baccalauréat Sciences physiques, option français', ecole:'Lycée qualifiant Abdelkrim Elkhattabi, El Goumt du Dadès', date:'2020 à 2021'}
];
const projets = [
  {titre:"Modélisation d'une cellule de flottation", tags:'Python, procédés miniers', cat:['Procédés','Données'],
   texte:"Simulation sous Python d'une cellule de flottation, l'appareil qui sépare un minerai de sa gangue grâce à des bulles d'air.",
   etapes:['Pulpe et réactifs',"Bulles d'air",'Mousse chargée','Concentré']},
  {titre:'Tableau de bord qualité du yaourt', tags:'Excel, VBA', cat:['Données','Qualité'],
   texte:"Suivi du contrôle qualité du yaourt dans Excel, avec un tableau de bord et une automatisation par VBA.",
   etapes:['Mesures','Feuille Excel','Macro VBA','Tableau de bord']},
  {titre:'Système HACCP sur une ligne de pasteurisation du lait', tags:"Projet de fin d'études de licence, 2024", cat:['Qualité'],
   texte:"Analyse des dangers, identification des points critiques (CCP) et maîtrise des risques pour la sécurité sanitaire du lait.",
   etapes:['Dangers','Points critiques','Limites','Surveillance']},
  {titre:"Traitement de la fluorine et extraction de l'argent", tags:'Valorisation des minerais', cat:['Procédés'],
   texte:"Étude des procédés qui permettent de valoriser deux ressources minières.",
   etapes:['Minerai','Broyage','Séparation','Produit valorisé']},
  {titre:'Power-to-X et énergies renouvelables', tags:'Carburants, géothermie', cat:['Énergie et ressources'],
   texte:"Étude de la production de carburants à partir d'électricité renouvelable et de l'exploitation géothermique.",
   etapes:['Électricité renouvelable','Électrolyse','Hydrogène','Carburants']},
  {titre:'Huiles essentielles et plantes aromatiques', tags:'Ressources naturelles', cat:['Énergie et ressources','Procédés'],
   texte:"Étude de la valorisation des plantes aromatiques et médicinales.",
   etapes:['Plante','Extraction','Séparation','Huile essentielle']}
];
const competences = [
  ['Procédés','Simulation et génie des procédés','DWSIM, NemrodW, Aspen Plus (débutant), ANSYS (débutant)'],
  ['Données','Programmation et données','Python, SAS, VBA, Power BI (débutant)'],
  ['Analyse','Analyse scientifique et conception','Minitab, OriginPro, ChemDraw, Gaussian, GaussView, AutoCAD, RDM, MindView'],
  ['Qualité','Qualité et amélioration continue','AMDEC, 5M, 5S, APR, HACCP'],
  ['Équipe','Organisation',"Gestion de projet et d'équipe, communication et relations publiques"],
  ['Bureautique','Bureautique','Word, Excel, PowerPoint, LaTeX']
];
const metiers = ['Génie chimique et procédés','Traitement des eaux','Matériaux et polymères',"Plans d'expériences",'Contrôle qualité'];

/* ---------- Affichage ---------- */
$('xp').innerHTML = experiences.map(e => `<article class="poste"><div><h3>${e.lieu}</h3><p>${e.role}, ${e.ville}</p><p class="date">${e.date}</p></div>
  <div><h3>${e.titre}</h3><p>${e.texte}</p><ul>${e.points.map(p => `<li>${p}</li>`).join('')}</ul><div class="outils">${e.outils.map(o => `<span>${o}</span>`).join('')}</div></div></article>`).join('');
$('frise').innerHTML = formation.map(f => `<li><h3>${f.titre}</h3><time>${f.date}</time><p class="sous">${f.ecole}</p>${f.plus ? `<p class="major">${f.plus}</p>` : ''}</li>`).join('');
$('liste').innerHTML = projets.map((p,i) => `<details${i ? '' : ' open'}><summary>${p.titre}<small>${p.tags}</small><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" stroke-width="2"/></svg></summary>
  <div class="corps"><p>${p.texte}</p><ol class="etapes">${p.etapes.map(e => `<li>${e}</li>`).join('')}</ol><p class="note">Schéma de principe</p></div></details>`).join('');

const choisir = (boite, b) => boite.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
const boutons = (boite, noms, agir) => {
  noms.forEach((n,i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n;
    b.onclick = () => { choisir(boite,b); agir(i); }; boite.append(b); });
  boite.querySelector('button').click();
};
const cats = ['Tous', ...new Set(projets.flatMap(p => p.cat))];
boutons($('filtres'), cats, i => {
  let n = 0;
  [...$('liste').children].forEach((d,k) => { const vu = !i || projets[k].cat.includes(cats[i]); d.hidden = !vu; n += vu; });
  $('compte').textContent = n + (n > 1 ? ' projets' : ' projet');
});
$('comp').innerHTML = competences.map(c => `<div><dt>${c[1]}</dt><dd>${c[2]}</dd></div>`).join('');
boutons($('orbite'), competences.map(c => c[0]), i => [...$('comp').children].forEach((d,k) => d.classList.toggle('actif', k === i)));
$('orbite').querySelectorAll('button').forEach((b,i) => {
  const a = (i / 6) * 2 * Math.PI - Math.PI / 2;
  b.style.left = 50 + 36 * Math.cos(a) + '%'; b.style.top = 50 + 36 * Math.sin(a) + '%';
});

/* ---------- Menu et thème ---------- */
const menu = ouvert => { $('liens').classList.toggle('ouvert', ouvert); $('menu').setAttribute('aria-expanded', ouvert); $('menu').setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu'); };
$('menu').onclick = () => menu(!$('liens').classList.contains('ouvert'));
$('liens').onclick = () => menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const liens = [...$('liens').children];
const suivi = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(a => a.classList.toggle('ici', a.hash === '#' + e.target.id)); }), {rootMargin:'-35% 0px -60%'});
document.querySelectorAll('main > section').forEach(s => suivi.observe(s));

let C = {};
const couleurs = () => { const s = getComputedStyle(racine); for (const n of ['bg','ink','doux','trait','eau','cuivre','carte']) C[n] = s.getPropertyValue('--' + n).trim(); };
try { const t = localStorage.getItem('theme'); if (t) racine.dataset.theme = t; } catch {}
$('theme').onclick = () => { const t = racine.dataset.theme === 'light' ? 'dark' : 'light'; racine.dataset.theme = t; try { localStorage.setItem('theme', t); } catch {} };
couleurs();
const themeObs = new MutationObserver(() => { couleurs(); if (calme) dessiner(); });
themeObs.observe(racine, {attributes:true, attributeFilter:['data-theme']});

/* ---------- Texte tapé ---------- */
if (!calme) {
  let m = 0, n = metiers[0].length, sens = -1;
  const taper = () => {
    n += sens; $('frappe').textContent = metiers[m].slice(0, n);
    let d = sens > 0 ? 65 : 32;
    if (sens > 0 && n === metiers[m].length) { sens = -1; d = 2200; }
    else if (n === 0) { m = (m + 1) % metiers.length; sens = 1; d = 300; }
    setTimeout(taper, d);
  };
  setTimeout(taper, 2500);
}

/* ---------- Dessins ---------- */
const toile = c => { const x = c.getContext('2d'), r = Math.min(devicePixelRatio || 1, 2), l = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(l*r) || c.height !== Math.round(h*r)) { c.width = Math.round(l*r); c.height = Math.round(h*r); }
  x.setTransform(r,0,0,r,0,0); x.clearRect(0,0,l,h); return [x,l,h]; };
const rond = (x,a,b,r,c) => { x.fillStyle = c; x.beginPath(); x.arc(a,b,Math.max(r,0),0,7); x.fill(); };
const trait = (x,pts,c,w=2) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); pts.forEach((p,i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); };
const alea = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };

const scenes = [
  ['Eau', "Jar Test : six béchers, six doses de réactif. La bonne dose donne l'eau la plus claire.", (x,l,h,t) => {
    const p = l / 6, trouble = [.75,.5,.25,.06,.2,.4], bas = h - 34, haut = 74;
    x.fillStyle = C.trait; x.fillRect(8, 16, l - 16, 14);
    trouble.forEach((q,i) => {
      const a = p*i + p*.14, w = p*.72, m = a + w/2;
      x.globalAlpha = .45; x.fillStyle = C.eau; x.fillRect(a, haut + 22, w, bas - haut - 22);
      x.globalAlpha = q; x.fillStyle = '#a77b50'; x.fillRect(a, haut + 22, w, bas - haut - 22); x.globalAlpha = 1;
      for (let k = 0; k < 7; k++) { const y = (alea(i*9+k) + t*.05*(1 + alea(k))) % 1; rond(x, a + 6 + alea(k*3+i)*(w-12), haut + 28 + y*(bas-haut-42), 2.4, '#8a5c35'); }
      x.fillStyle = '#8a5c35'; x.fillRect(a, bas - 5 - (1-q)*9, w, 5 + (1-q)*9);
      trait(x, [[m,30],[m,bas-46]], C.doux, 2);
      const b = Math.abs(Math.cos(t*2.2 + i*.4)) * w*.3 + 3; x.fillStyle = C.ink; x.fillRect(m - b, bas - 56, b*2, 11);
      trait(x, [[a,haut],[a,bas],[a+w,bas],[a+w,haut]], C.ink, 2);
      if (i === 3) { x.fillStyle = C.cuivre; x.beginPath(); x.moveTo(m,bas+9); x.lineTo(m-8,bas+23); x.lineTo(m+8,bas+23); x.fill(); }
    });
  }],
  ['Matériaux', "Biocomposite : des grains de poudre végétale dispersés entre les chaînes de polypropylène.", (x,l,h,t) => {
    for (let r = 0; r < 5; r++) { const pts = [], pas = 21;
      for (let i = -1; i*pas < l + pas; i++) pts.push([i*pas, h*(r+.5)/5 + (i%2 ? 9 : -9) + Math.sin(i*.35 + t*.7 + r)*11]);
      trait(x, pts, C.trait, 5); pts.forEach((p,i) => { rond(x,...p,5.5,C.eau); if (i%2) { trait(x,[p,[p[0],p[1]+15]],C.trait,3); rond(x,p[0],p[1]+15,3.6,C.ink); } }); }
    for (let i = 0; i < 9; i++) { const a = alea(i+3)*l*.9 + l*.05, b = h*((i%4)+1)/5 + Math.sin(t*.7 + i)*7, r = 10 + alea(i*5)*8;
      x.fillStyle = C.cuivre; x.beginPath(); for (let k = 0; k < 7; k++) { const g = k/7*6.283 + i, q = r*(.75 + alea(i*7+k)*.4); x.lineTo(a + q*Math.cos(g), b + q*Math.sin(g)); } x.fill(); }
  }],
  ['Procédés', "Cellule de flottation : les bulles d'air emportent le minéral utile vers la mousse.", (x,l,h,t) => {
    const w = Math.min(l*.78, 380), a = (l-w)/2, b = a + w, haut = 48, bas = h - 14, m = l/2;
    x.globalAlpha = .28; x.fillStyle = C.eau; x.fillRect(a, haut+34, w, bas-haut-34); x.globalAlpha = 1;
    for (let i = 0; i < 46; i++) { const v = (alea(i) + t*(.07 + alea(i+50)*.08)) % 1, y = bas - 38 - v*(bas-haut-72), e = 14 + v*w*.42, xx = m + (alea(i+90)*2-1)*e, r = 3 + alea(i+20)*5;
      x.strokeStyle = C.eau; x.lineWidth = 1.6; x.beginPath(); x.arc(xx,y,r,0,7); x.stroke(); if (i%2) rond(x, xx+r, y, 2.8, C.cuivre); }
    for (let i = 0; i < 44; i++) { const xx = a + 8 + (i%22)*(w-16)/21; rond(x, xx, haut + 12 + (i>21 ? 13 : 0) + Math.sin(t*1.4 + i*2)*2, 9, i%2 ? C.eau : C.doux); rond(x, xx+3, haut + 11 + (i>21 ? 13 : 0), 2.6, C.cuivre); }
    trait(x, [[m,6],[m,bas-30]], C.ink, 5); const q = Math.abs(Math.cos(t*3))*34 + 6; x.fillStyle = C.ink; x.fillRect(m-q, bas-38, q*2, 14);
    trait(x, [[a-26,haut+14],[a,haut],[a,bas],[b,bas],[b,haut],[b+26,haut+14]], C.ink, 3);
  }],
  ["Plan d'essais", "Trois facteurs à trois niveaux : neuf essais bien placés au lieu de vingt-sept.", (x,l,h,t) => {
    const g = t*.35 + .6, s = Math.min(l,h)*.27;
    const P = (i,j,k) => { const a = i-1, b = j-1, c = k-1, u = a*Math.cos(g) - c*Math.sin(g), v = a*Math.sin(g) + c*Math.cos(g), z = 1 + v*.12; return [l/2 + u*s*z, h/2 + (b*.93 + v*.3)*s*z, v]; };
    for (const u of [0,2]) for (const v of [0,2]) for (const q of [[[0,u,v],[2,u,v]],[[u,0,v],[u,2,v]],[[u,v,0],[u,v,2]]]) trait(x, q.map(n => P(...n).slice(0,2)), C.trait, 2);
    const pts = []; for (let i=0;i<3;i++) for (let j=0;j<3;j++) for (let k=0;k<3;k++) pts.push([...P(i,j,k), (i+j)%3 === k]);
    pts.sort((a,b) => a[2]-b[2]).forEach(p => p[3] ? rond(x,p[0],p[1],10+p[2]*2,C.cuivre) : rond(x,p[0],p[1],4,C.doux));
  }]
];
let scene = 0;
const atomes = Array.from({length:34}, (_,i) => ({x:alea(i), y:alea(i+40), u:(alea(i+80)-.5)*.012, v:(alea(i+120)-.5)*.012, r:2 + alea(i+160)*3}));
const fond = t => {
  const [x,l,h] = toile($('fond')), n = l < 700 ? 16 : 34, f = v => ((v % 1) + 1) % 1;
  const p = atomes.slice(0,n).map(a => [f(a.x + a.u*t)*l, f(a.y + a.v*t)*h, a.r]);
  for (let i = 0; i < n; i++) for (let j = i+1; j < n; j++) { const d = Math.hypot(p[i][0]-p[j][0], p[i][1]-p[j][1]); if (d < 170) { x.globalAlpha = 1 - d/170; trait(x,[p[i].slice(0,2),p[j].slice(0,2)],C.trait,1.5); } }
  x.globalAlpha = 1; p.forEach((q,i) => rond(x,...q, i%4 ? C.eau : C.cuivre));
};
let visible = true, dernier = 0;
function dessiner(ms = 4000) { fond(ms/1000); if (visible) { const [x,l,h] = toile($('labo')); scenes[scene][2](x,l,h,ms/1000); } }
const vue = new IntersectionObserver(e => { visible = e[0].isIntersecting; });
boutons($('onglets'), scenes.map(s => s[0]), i => { scene = i; $('legende').textContent = scenes[i][1]; if (calme) dessiner(); });
if (calme) { dessiner(); addEventListener('resize', () => dessiner()); }
else { vue.observe($('labo')); const boucle = ms => { if (ms - dernier > 30) { dernier = ms; dessiner(ms); } requestAnimationFrame(boucle); }; requestAnimationFrame(boucle); }
}
