
const opening=document.getElementById('opening');
document.getElementById('openInvitation').addEventListener('click',()=>{
  opening.classList.add('hide');document.body.classList.remove('locked');
  setTimeout(()=>opening.remove(),800);
});
const params=new URLSearchParams(location.search);
const guest=params.get('to')||params.get('name');
if(guest) document.getElementById('guestName').textContent=guest;

const target=new Date('2026-08-09T07:00:00+07:00').getTime();
function updateCountdown(){
  const diff=Math.max(0,target-Date.now());
  const vals=[
    ['Hari',Math.floor(diff/86400000)],
    ['Jam',Math.floor(diff/3600000)%24],
    ['Menit',Math.floor(diff/60000)%60],
    ['Detik',Math.floor(diff/1000)%60]
  ];
  document.getElementById('countdown').innerHTML=vals.map(([l,v])=>`<div><strong>${String(v).padStart(2,'0')}</strong><span>${l}</span></div>`).join('');
}
updateCountdown();setInterval(updateCountdown,1000);

const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const sections=[...document.querySelectorAll('main section[id]')];
const nav=[...document.querySelectorAll('.bottom-nav a')];
const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){nav.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${e.target.id}`))}})
},{rootMargin:'-45% 0px -45% 0px'});
sections.forEach(s=>sectionObserver.observe(s));

const dialog=document.getElementById('lightbox'), lightImg=document.getElementById('lightboxImg');
document.querySelectorAll('.gallery-item').forEach(btn=>btn.addEventListener('click',()=>{
  const img=btn.querySelector('img');lightImg.src=img.src;lightImg.alt=img.alt;dialog.showModal();
}));
document.getElementById('closeLightbox').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

document.querySelector('.copy-link').addEventListener('click',async e=>{
  try{await navigator.clipboard.writeText(e.currentTarget.dataset.link)}catch{prompt('Salin link lokasi:',e.currentTarget.dataset.link)}
  const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000);
});
