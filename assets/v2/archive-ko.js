{
const JOBS=[
  {when:"2026 – 현재",org:"SOAMING LAB",role:"Founder",head:"찾아가는 맞춤형 운동 코칭 브랜드를 창업했어요"},
  {when:"2026",org:"멋쟁이사자처럼",role:"B2U 사업개발",head:"20개 대학과 함께한 AI · 창업 교육 사업에서 발굴부터 운영까지 맡았어요"},
  {when:"2024 – 2026",org:"FURSYS Group",role:"교육 · 영업 · 마케팅",head:"가구 회사의 첫 커뮤니티 매니저로 시작했어요",sub:"이어서 대기업 유통망 교육과 커뮤니티를 맡았고, 영업팀에서는 전체 대리점 계약 업무를 맡았어요."},
  {when:"2022 – 2024",org:"MCM · METES Institute",role:"Founding Member",head:"1,000명+ 창업가 커뮤니티를 처음부터 함께 만들었어요"},
  {when:"2022",org:"(주)라이너스",role:"전략기획",head:"서비스 기획과 사업 제안서 작성을 맡았어요"}
];
document.getElementById("jobs").innerHTML=JOBS.map(j=>`<li><div><span class="when">${j.when}</span><span class="org">${j.org}</span><span class="role">${j.role}</span></div><div><p class="head">${j.head}</p>${j.sub?`<p class="jsub">${j.sub}</p>`:""}</div></li>`).join("");

const CLASSES=[
  {y:"2026",k:"학교 · 교원 연수",t:"송일초등학교 교원역량강화 연수 ‘교실바레’",d:"선생님들이 교실에서 아이들과 바레를 어떻게 함께할 수 있는지 알려드리고, 직접 실습해 보는 2시간 연수를 진행했어요. 아침 조례에 바로 적용하는 방법까지 함께 드렸어요."},
  {y:"2026",k:"웰니스 공간 협업",t:"‘움직임 끝에 만나는 나’ in 제주",d:"제주 웰니스 공간 에가톳 라이브러리에서 바레로 몸을 깨운 뒤, 한 해의 생각과 감정을 글로 써보며 회고하고 함께 나눴어요."},
  {y:"2026",k:"브랜드 협업",t:"‘움직임 끝에 만나는 나’ in 판교",d:"판교 요가 스튜디오 에이와(AYWA)에 직접 제안해, 크라이치즈버거 · 콘치웨어와 함께 움직임과 글쓰기 클래스를 진행했어요."},
  {y:"2026",k:"커뮤니티",t:"외국인과 함께한 영어 그룹 운동",d:"추석을 앞두고, 가족과 떨어져 한국에 사는 외국인들이 서로 연결될 수 있도록 Vital Vibe Studio에서 영어 운동 클래스와 식사 네트워킹을 열었어요."},
  {y:"2026",k:"개인 · 소그룹",t:"한국인 대상 소규모 바레 클래스",d:"운동이 처음인 분도 부담 없이 따라오며, 움직이는 동안 에너지를 얻어가는 시간이었어요."},
  {y:"2023",k:"온라인",t:"메타버스 온라인 운동 세션",d:"Spatial과 Zoom으로 각자 집에서 참여한 온라인 매트 필라테스 세션이에요. 장소에 상관없이 함께 운동하는 방식을 실험했어요."},
  {y:"2019",k:"대학 커뮤니티",t:"Girls, Let’s Workout",d:"여성 24명이 6개월 동안 매주 모여 스컬프트와 매트 필라테스를 하며 운동을 습관으로 만들었어요."}
];
document.getElementById("classes").innerHTML=CLASSES.map(c=>`<li><div class="t"><span class="y">${c.y}</span><b>${c.t}</b><span class="k">${c.k}</span></div><p>${c.d}</p></li>`).join("");

const EPS=[["1편","은사 그리고 에너지","DfbqnOcO_6x"],["2편","몰입, 선한 영향력","DfcsmNUvs_H"],["3편","제로 투 원, 문화사역","DfdvOWuhD6J"],["4편","운동인의 삶으로 진입","DffC70rt3ZP"],["5편","웰니스는 나를 알고, 나에게 편한 걸 고르는 일","DfgohwWNvU4"],["6편","다정함은 체력에서 그리고 나의 꿈","DfgzHRZAofe"]];
document.getElementById("eps").innerHTML=EPS.map(e=>`<a href="https://www.instagram.com/p/${e[2]}/"><span>${e[0]}</span> ${e[1]}</a>`).join("");

/* open everything when printing */
const all=()=>document.querySelectorAll("details");
let opened=[];
addEventListener("beforeprint",()=>{opened=[...all()].map(d=>d.open);all().forEach(d=>d.open=true)});
addEventListener("afterprint",()=>{all().forEach((d,i)=>d.open=opened[i]??false)});
{const G="../assets/v2/gallery/";const PH=n=>"사진 "+n+"장";const ALBUMS=[{"t": "송일초등학교 교원연수 ‘교실바레’", "c": "photo33.jpg", "p": ["photo33.jpg", "photo30.jpg", "photo31.jpg", "photo32.jpg"]}, {"t": "‘움직임 끝에 만나는 나’ in 제주", "c": "poster-jeju.jpg", "p": ["poster-jeju.jpg", "jeju01.jpg", "jeju02.jpg", "jeju03.jpg", "jeju04.jpg", "jeju05.jpg", "jeju06.jpg", "jeju07.jpg", "jeju08.jpg", "jeju09.jpg", "jeju10.jpg"]}, {"t": "‘움직임 끝에 만나는 나’ in 판교", "c": "poster-aywa.jpg", "p": ["poster-aywa.jpg", "photo19.jpg", "photo28.jpg", "photo27.jpg", "photo21.jpg", "photo22.jpg", "photo18.jpg"]}, {"t": "외국인과 함께한 영어 그룹 운동", "c": "poster-international.jpg", "p": ["poster-international.jpg", "photo11.jpg", "photo10.jpg", "photo08.jpg", "photo09.jpg", "photo26.jpg", "photo12.jpg"]}, {"t": "한국인 대상 소규모 바레 클래스", "c": "photo02.jpg", "p": ["photo02.jpg", "photo01.jpg", "photo25.jpg", "photo03.jpg", "photo04.jpg", "photo05.jpg"]}];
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
