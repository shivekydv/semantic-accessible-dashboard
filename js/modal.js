// Minimal accessible modal wiring using native <dialog> (focus trap + Esc built in)
document.querySelectorAll('[data-open-modal]').forEach(btn=>{
  btn.addEventListener('click',()=>document.getElementById(btn.dataset.openModal).showModal());
});
document.querySelectorAll('[data-close-modal]').forEach(btn=>{
  btn.addEventListener('click',()=>btn.closest('dialog').close());
});
