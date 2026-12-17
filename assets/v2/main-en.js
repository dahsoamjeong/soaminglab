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
}
