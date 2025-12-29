// simple interactions: toggle nav, set year, small demo handler
document.getElementById('year').textContent = new Date().getFullYear();
const nav = document.getElementById('mainNav');
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => nav.classList.toggle('show'));

function startDemo(e){
  e.preventDefault();
  const f = new FormData(e.target);
  const name = f.get('name');
  const email = f.get('email');
  alert(`Thanks ${name}. We'll send next steps to ${email}.`);
  e.target.reset();
}
window.startDemo = startDemo;

// new: contact-options interactions
function openContactOptions(e){
  if (e && e.preventDefault) e.preventDefault();
  const el = document.getElementById('contact-options');
  if (!el) return;
  el.classList.add('visible');
  el.setAttribute('aria-hidden','false');
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function closeContactOptions(){
  const el = document.getElementById('contact-options');
  if (!el) return;
  el.classList.remove('visible');
  el.setAttribute('aria-hidden','true');
}
function goToForm(){
  // kept for backward compatibility — open inline contact options
  const panel = document.getElementById('contact-options');
  if (!panel) return;
  panel.classList.add('visible');
  panel.setAttribute('aria-hidden','false');
}
function showTallyEmbed(){
  openContactOptions();
  const el = document.getElementById('tallyEmbed');
  if (!el) return;
  el.style.display = 'block';
  el.setAttribute('aria-hidden','false');
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function hideTallyEmbed(){
  const el = document.getElementById('tallyEmbed');
  if (!el) return;
  el.style.display = 'none';
  el.setAttribute('aria-hidden','true');
}
function closeInlineForm(){
  const inline = document.getElementById('contact-inline-form');
  if (!inline) return;
  inline.classList.remove('visible');
  inline.setAttribute('aria-hidden','true');
}
window.openContactOptions = openContactOptions;
window.closeContactOptions = closeContactOptions;
window.goToForm = goToForm;
window.closeInlineForm = closeInlineForm;
window.showTallyEmbed = showTallyEmbed;
window.hideTallyEmbed = hideTallyEmbed;