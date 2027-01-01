{
const JOBS=[
  {when:"2026 – Present",org:"SOAMING LAB",role:"Founder",head:"Founded a brand that brings custom movement coaching to wherever you are"},
  {when:"2026",org:"LIKELION",role:"University partnerships (B2U)",head:"Worked on an AI and startup education program with 20 universities, from business development to delivery"},
  {when:"2024 – 2026",org:"FURSYS Group",role:"Training · Sales · Marketing",head:"Started as the furniture company’s first community manager",sub:"I then led training and community for its major retail channel, and on the sales team I handled contracts for all of its dealers."},
  {when:"2022 – 2024",org:"MCM · METES Institute",role:"Founding Member",head:"Helped build a 1,000+ member founder community from the ground up"},
  {when:"2022",org:"Linus Inc.",role:"Strategic Planning",head:"Worked on service planning and business proposals"}
];
document.getElementById("jobs").innerHTML=JOBS.map(j=>`<li><div><span class="when">${j.when}</span><span class="org">${j.org}</span><span class="role">${j.role}</span></div><div><p class="head">${j.head}</p>${j.sub?`<p class="jsub">${j.sub}</p>`:""}</div></li>`).join("");

const CLASSES=[
  {y:"2026",k:"School · Teacher training",t:"“Classroom Barre” teacher workshop at Songil Elementary School",d:"A two-hour, hands-on workshop showing teachers how to bring barre into the classroom with their students, including how to use it in the morning class routine."},
  {y:"2026",k:"Wellness space partnership",t:"Meet Yourself Through Movement in Jeju",d:"At Egattoc Library, a wellness space in Jeju, we woke up the body with barre, then wrote about our thoughts and feelings from the year and shared them."},
  {y:"2026",k:"Brand collaboration",t:"Meet Yourself Through Movement in Pangyo",d:"I pitched the idea to AYWA, a yoga studio in Pangyo, and ran a movement and writing class with Crycheeseburger and Conch."},
  {y:"2026",k:"Community",t:"English group workout with internationals",d:"Right before Chuseok, the Korean harvest holiday, I hosted an English barre class and dinner networking at Vital Vibe Studio so internationals living far from family could connect."},
  {y:"2026",k:"Individuals · Small groups",t:"Small-group barre class for Korean participants",d:"A class where even first-timers could keep up, and everyone left with more energy than they came in with."},
  {y:"2023",k:"Online",t:"Online workout in the metaverse",d:"A mat Pilates session on Spatial and Zoom, with everyone joining from home. A little experiment in working out together, wherever you are."},
  {y:"2019",k:"University community",t:"Girls, Let’s Workout",d:"Twenty-four women met every week for six months for sculpt and mat Pilates, and turned working out into a habit."}
];
document.getElementById("classes").innerHTML=CLASSES.map(c=>`<li><div class="t"><span class="y">${c.y}</span><b>${c.t}</b><span class="k">${c.k}</span></div><p>${c.d}</p></li>`).join("");

const EPS=[["Ep. 1","Gifts and energy","DfbqnOcO_6x"],["Ep. 2","Flow and doing good","DfcsmNUvs_H"],["Ep. 3","Zero to one, and culture ministry","DfdvOWuhD6J"],["Ep. 4","Stepping into life as a fitness person","DffC70rt3ZP"],["Ep. 5","Wellness is knowing yourself and choosing what feels right","DfgohwWNvU4"],["Ep. 6","Kindness comes from stamina, and my dream","DfgzHRZAofe"]];
document.getElementById("eps").innerHTML=EPS.map(e=>`<a href="https://www.instagram.com/p/${e[2]}/"><span>${e[0]}</span> ${e[1]}</a>`).join("");

/* open everything when printing */
const all=()=>document.querySelectorAll("details");
let opened=[];
addEventListener("beforeprint",()=>{opened=[...all()].map(d=>d.open);all().forEach(d=>d.open=true)});
addEventListener("afterprint",()=>{all().forEach((d,i)=>d.open=opened[i]??false)});
{const G="../../assets/v2/gallery/";const PH=n=>n+" photos";const ALBUMS=[{"t": "“Classroom Barre” teacher workshop at Songil Elementary School", "c": "photo33.jpg", "p": ["photo33.jpg", "photo30.jpg", "photo31.jpg", "photo32.jpg"]}, {"t": "Meet Yourself Through Movement in Jeju", "c": "poster-jeju.jpg", "p": ["poster-jeju.jpg", "jeju01.jpg", "jeju02.jpg", "jeju03.jpg", "jeju04.jpg", "jeju05.jpg", "jeju06.jpg", "jeju07.jpg", "jeju08.jpg", "jeju09.jpg", "jeju10.jpg"]}, {"t": "Meet Yourself Through Movement in Pangyo", "c": "poster-aywa.jpg", "p": ["poster-aywa.jpg", "photo19.jpg", "photo28.jpg", "photo27.jpg", "photo21.jpg", "photo22.jpg", "photo18.jpg"]}, {"t": "English group workout with internationals", "c": "poster-international.jpg", "p": ["poster-international.jpg", "photo11.jpg", "photo10.jpg", "photo08.jpg", "photo09.jpg", "photo26.jpg", "photo12.jpg"]}, {"t": "Small-group barre class for Korean participants", "c": "photo02.jpg", "p": ["photo02.jpg", "photo01.jpg", "photo25.jpg", "photo03.jpg", "photo04.jpg", "photo05.jpg"]}];
/* class photo albums: tap a cover, swipe through that class's photos */
(()=>{const box=document.getElementById("albums"),lb=document.getElementById("lb");if(!box||!lb)return;
const img=document.getElementById("lbImg"),info=document.getElementById("lbInfo");let cur=null,i=0,opener=null;
const show=n=>{i=(n+cur.p.length)%cur.p.length;img.src=G+cur.p[i];img.alt=cur.t+" "+(i+1);info.textContent=cur.t+" · "+(i+1)+" / "+cur.p.length;const nx=new Image();nx.src=G+cur.p[(i+1)%cur.p.length];};
const close=()=>{lb.hidden=true;document.body.style.overflow="";opener&&opener.focus();};
ALBUMS.forEach(a=>{const b=document.createElement("button");b.type="button";
b.innerHTML=`<img src="${G}${a.c}" alt="" loading="lazy" decoding="async"><b>${a.t}</b><span>${PH(a.p.length)}</span>`;
b.addEventListener("click",()=>{cur=a;opener=b;show(0);lb.hidden=false;document.body.style.overflow="hidden";document.getElementById("lbClose").focus();});box.appendChild(b);});
document.getElementById("lbClose").addEventListener("click",close);
document.getElementById("lbPrev").addEventListener("click",()=>show(i-1));
document.getElementById("lbNext").addEventListener("click",()=>show(i+1));
lb.addEventListener("click",e=>{if(e.target===lb)close();});
addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1);});
let x=0;lb.addEventListener("touchstart",e=>{x=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(i+(d<0?1:-1));});
})();
}
}
