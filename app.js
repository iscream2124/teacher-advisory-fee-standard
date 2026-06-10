const slides=[...document.querySelectorAll('.slide')];
const dots=document.getElementById('dots');
const counter=document.getElementById('counter');
const progressBar=document.getElementById('progressBar');
let current=0;

slides.forEach((slide,i)=>{
  const dot=document.createElement('button');
  dot.className='dot';
  dot.type='button';
  dot.setAttribute('aria-label',`${i+1}번 슬라이드: ${slide.dataset.title}`);
  dot.addEventListener('click',()=>show(i));
  dots.appendChild(dot);
});

function show(i){
  current=(i+slides.length)%slides.length;
  slides.forEach((s,idx)=>s.classList.toggle('active',idx===current));
  [...dots.children].forEach((d,idx)=>d.classList.toggle('active',idx===current));
  counter.textContent=`${current+1} / ${slides.length}`;
  progressBar.style.width=`${((current+1)/slides.length)*100}%`;
}

document.getElementById('prev').addEventListener('click',()=>show(current-1));
document.getElementById('next').addEventListener('click',()=>show(current+1));
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight') show(current+1);
  if(e.key==='ArrowLeft') show(current-1);
});

document.getElementById('copyLink').addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(location.href);
    const btn=document.getElementById('copyLink');
    const old=btn.textContent;
    btn.textContent='복사 완료';
    setTimeout(()=>btn.textContent=old,1500);
  }catch(e){
    prompt('링크를 복사하세요',location.href);
  }
});

document.getElementById('shareSlack').addEventListener('click',()=>{
  const url=`https://slack.com/share?url=${encodeURIComponent(location.href)}&text=${encodeURIComponent(document.title)}`;
  window.open(url,'_blank','noopener,noreferrer');
});

show(0);
