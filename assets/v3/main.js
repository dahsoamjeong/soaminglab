/* SOAMING LAB v3: project photo albums + lightbox (no inline JS, CSP-friendly) */
(()=>{
const base=document.querySelector('script[src*="assets/v3/main.js"]').getAttribute("src").split("?")[0].replace("v3/main.js","v2/gallery/");
const EN=document.documentElement.lang==="en";
const T=EN?{songil:"Teacher training at Songil Elementary School",jeju:"Meet Yourself Through Movement in Jeju",aywa:"Meet Yourself Through Movement in Pangyo",intl:"Movement in English with internationals",small:"Small-group movement class"}
:{songil:"송일초등학교 교원 연수",jeju:"움직임 끝에 만나는 나 in 제주",aywa:"움직임 끝에 만나는 나 in 판교",intl:"외국인과 함께한 영어 움직임 클래스",small:"한국인 대상 소그룹 움직임 클래스"};
const ALBUMS={
  songil:{t:T.songil,p:["photo30","photo31","photo32","photo33"]},
  jeju:{t:T.jeju,p:["poster-jeju","jeju01","jeju02","jeju03","jeju04","jeju05","jeju06","jeju07","jeju08","jeju09","jeju10"]},
  aywa:{t:T.aywa,p:["poster-aywa","photo19","photo28","photo27","photo21","photo22","photo18"]},
  intl:{t:T.intl,p:["poster-international","photo11","photo10","photo08","photo09","photo26","photo12"]},
  small:{t:T.small,p:["photo02","photo01","photo25","photo03","photo04","photo05"]}
};
const lb=document.getElementById("lb");if(!lb)return;
const img=document.getElementById("lbImg"),info=document.getElementById("lbInfo");
let cur=null,i=0,opener=null;
const show=n=>{i=(n+cur.p.length)%cur.p.length;img.src=base+cur.p[i]+".jpg";img.alt=cur.t+(EN?" photo ":" 사진 ")+(i+1);info.textContent=cur.t+" · "+(i+1)+" / "+cur.p.length;new Image().src=base+cur.p[(i+1)%cur.p.length]+".jpg";};
const close=()=>{lb.hidden=true;document.body.style.overflow="";opener&&opener.focus();};
document.querySelectorAll("[data-album]").forEach(b=>b.addEventListener("click",()=>{cur=ALBUMS[b.dataset.album];if(!cur)return;opener=b;show(0);lb.hidden=false;document.body.style.overflow="hidden";document.getElementById("lbClose").focus();}));
document.getElementById("lbClose").addEventListener("click",close);
document.getElementById("lbPrev").addEventListener("click",()=>show(i-1));
document.getElementById("lbNext").addEventListener("click",()=>show(i+1));
lb.addEventListener("click",e=>{if(e.target===lb)close();});
addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1);});
let x=0;lb.addEventListener("touchstart",e=>{x=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(i+(d<0?1:-1));});
})();

/* scroll interaction: highlight the item in the middle of the screen, reveal blocks as they enter */
(()=>{
const root=document.documentElement;root.classList.remove("nojs");root.classList.add("js");
if(!("IntersectionObserver" in window)){document.querySelectorAll(".hl > *").forEach(e=>e.classList.add("on"));document.querySelectorAll(".rv").forEach(e=>e.classList.add("in"));return;}
/* light the item closest to the middle of the screen; computed on every scroll frame so no item is skipped */
const lists=[...document.querySelectorAll(".hl")];
let ticking=false;
const update=()=>{ticking=false;const c=innerHeight/2;
  lists.forEach(l=>{const kids=[...l.children];if(!kids.length)return;
    let best=kids[0],bd=Infinity;
    kids.forEach(k=>{const r=k.getBoundingClientRect();const d=r.top>c?r.top-c:(r.bottom<c?c-r.bottom:0);if(d<bd){bd=d;best=k;}});
    kids.forEach(k=>k.classList.toggle("on",k===best));});};
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}};
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);update();
/* partner logos: endless strip drifting left to right (static when reduced motion is preferred) */
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  document.querySelectorAll(".partners ul").forEach(u=>{
    const wrap=document.createElement("div");wrap.className="mq";u.parentNode.insertBefore(wrap,u);wrap.appendChild(u);
    [...u.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute("aria-hidden","true");c.querySelectorAll("img").forEach(i=>{i.alt="";i.removeAttribute("title")});u.appendChild(c);});
    u.querySelectorAll("img").forEach(i=>i.loading="eager");
  });
}
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target);}}),{rootMargin:"0px 0px -10% 0px"});
document.querySelectorAll(".rv").forEach(e=>rv.observe(e));
})();
