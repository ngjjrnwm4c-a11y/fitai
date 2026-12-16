const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const workoutDays=[
{label:"1-Cİ GÜN · PUSH",title:"Sinə + triceps",desc:"Sinə və arxa qol əzələləri",type:"GÜC",summary:["⏱ 60–70 dəq","▣ 5 hərəkət","↗ Orta-yüksək"],items:[["Bench Press","4 set × 6–10 təkrar","Sinə"],["Incline Dumbbell Press","3 set × 8–12 təkrar","Üst sinə"],["Chest Press Machine","3 set × 10–12 təkrar","Sinə"],["Cable Fly","3 set × 12–15 təkrar","Sinə"],["Triceps Pushdown","3 set × 10–12 təkrar","Triceps"]]},
{label:"2-Cİ GÜN · PULL",title:"Kürək + biceps",desc:"Kürək və ön qol əzələləri",type:"GÜC",summary:["⏱ 60–70 dəq","▣ 5 hərəkət","↗ Orta-yüksək"],items:[["Lat Pulldown","4 set × 8–12 təkrar","Kürək"],["Seated Cable Row","3 set × 8–12 təkrar","Kürək"],["Chest-Supported Row","3 set × 10–12 təkrar","Kürək"],["Face Pull","3 set × 12–15 təkrar","Arxa çiyin"],["Dumbbell Curl","3 set × 10–12 təkrar","Biceps"]]},
{label:"3-CÜ GÜN · CARDIO",title:"Kardio + qarın",desc:"Ürək-damar dözümlülüyü və core",type:"KARDİO",summary:["⏱ 30–45 dəq","▣ 4 blok","↗ Aşağı-orta"],items:[["Sürətli yeriş / treadmill","20–30 dəq · rahat temp","Kardio"],["Velotrenajor","8–10 dəq rahat temp","Kardio"],["Plank","3 set × 20–40 san","Core"],["Dead Bug","3 set × 10 hər tərəf","Core"]],note:"Kardio günündə özünü tükətmə. Başlanğıcda yeriş və velotrenajor kimi aşağı təsirli seçimlər et; müddət və tempi tədricən artır."},
{label:"4-CÜ GÜN · SHOULDERS",title:"Çiyin + trapez",desc:"Ön, yan və arxa deltoidlər",type:"GÜC",summary:["⏱ 50–60 dəq","▣ 4 hərəkət","↗ Orta"],items:[["Seated Shoulder Press","3 set × 8–10 təkrar","Çiyin"],["Dumbbell Lateral Raise","3 set × 12–15 təkrar","Yan çiyin"],["Reverse Pec Deck","3 set × 12–15 təkrar","Arxa çiyin"],["Dumbbell Shrug","3 set × 10–12 təkrar","Trapez"]]},
{label:"5-Cİ GÜN · ARMS",title:"Biceps + triceps",desc:"Ön və arxa qol əzələləri",type:"GÜC",summary:["⏱ 45–55 dəq","▣ 4 hərəkət","↗ Orta"],items:[["EZ-Bar Curl","3 set × 8–12 təkrar","Biceps"],["Hammer Curl","3 set × 10–12 təkrar","Brachialis"],["Cable Triceps Extension","3 set × 10–12 təkrar","Triceps"],["Overhead Triceps Extension","2–3 set × 12 təkrar","Triceps"]]},
{label:"6-CI GÜN · LEGS",title:"Ayaq + baldır",desc:"Quadriceps, hamstring, glute və baldır",type:"GÜC",summary:["⏱ 60–70 dəq","▣ 5 hərəkət","↗ Orta-yüksək"],items:[["Leg Press","4 set × 8–12 təkrar","Quadriceps"],["Goblet Squat","3 set × 8–10 təkrar","Ayaq"],["Romanian Deadlift","3 set × 8–10 təkrar","Arxa bud"],["Leg Curl","3 set × 10–12 təkrar","Hamstring"],["Standing Calf Raise","3 set × 12–15 təkrar","Baldır"]]},
{label:"7-Cİ GÜN · RECOVERY",title:"İstirahət + bərpa",desc:"Yüngül hərəkət və elastiklik",type:"BƏRPA",summary:["⏱ 20–30 dəq","▣ Aktiv bərpa","↗ Aşağı"],items:[["Rahat gəzinti","15–20 dəq · istəyə bağlı","Aktiv bərpa"],["Yüngül mobilizasiya","5–10 dəq · ağrısız diapazon","Elastiklik"]],note:"İstirahət əzələ inkişafının bir hissəsidir. Yorğunluq və ağrı varsa tam istirahət et."}
];
let selectedWorkoutDay=0;
let checked=JSON.parse(localStorage.getItem("fitai-checks-by-day")||"{}");
function updateProgress(){const done=(checked[selectedWorkoutDay]||[]).length;const total=workoutDays[selectedWorkoutDay].items.length;const summary=$("#workoutSummary");if(summary)summary.dataset.progress=`${done}/${total} tamamlandı`;}
function renderExercises(){
 const day=workoutDays[selectedWorkoutDay];
 $("#workoutDayLabel").textContent=day.label;$("#workoutDayTitle").textContent=day.title;$("#workoutDayDesc").textContent=day.desc;$("#workoutDayType").textContent=day.type;
 $("#workoutSummary").innerHTML=day.summary.map(x=>`<span>${x}</span>`).join("");
 const list=$("#exerciseList");list.innerHTML="";const done=checked[selectedWorkoutDay]||[];
 day.items.forEach((e,i)=>{const row=document.createElement("label");row.className="exercise";row.innerHTML=`<div class="num">${String(i+1).padStart(2,"0")}</div><div><b>${e[0]}</b><small>${e[2]} · ${e[1]}</small></div><input type="checkbox" ${done.includes(i)?"checked":""} aria-label="${e[0]} tamamlandı">`;row.querySelector("input").addEventListener("change",ev=>{const current=checked[selectedWorkoutDay]||[];checked[selectedWorkoutDay]=ev.target.checked?[...current,i]:current.filter(x=>x!==i);localStorage.setItem("fitai-checks-by-day",JSON.stringify(checked));updateProgress()});list.append(row)});
 const note=$("#cardioNote");if(day.note){note.hidden=false;note.textContent=day.note}else{note.hidden=true;note.textContent=""}updateProgress();
}
$$("[data-day]").forEach(b=>b.addEventListener("click",()=>{selectedWorkoutDay=Number(b.dataset.day);$$("[data-day]").forEach(x=>x.classList.toggle("active",x===b));renderExercises()}));
renderExercises();
function showTab(id){$$(".screen").forEach(s=>s.classList.toggle("active",s.id===id));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
function updateWater(){water=Math.max(0,Math.min(8,water));$("#waterCount").textContent=`${water} / 8`;localStorage.setItem("fitai-water",water)}
$("#waterPlus").addEventListener("click",()=>{water++;updateWater()});$("#waterMinus").addEventListener("click",()=>{water--;updateWater()});
$("#finishWorkout").addEventListener("click",()=>{const done=(checked[selectedWorkoutDay]||[]).length;const total=workoutDays[selectedWorkoutDay].items.length;if(done===0){toast("Əvvəl hərəkətləri tamamla.");return}toast(done===total?"Günün məşqi tamamlandı! 💪":"İrəliləyiş yadda saxlanıldı.");});
const advice={
"əzələ":"Əzələ artırmaq üçün davamlı güc məşqi, kifayət qədər protein, yuxu və uyğun enerji qəbulu vacibdir. Həftədə 3-4 gün əsas əzələ qruplarını işlətməklə başlaya bilərsən. Yükü tədricən artır və texnikanı qoru.",
"protein":"Protein ehtiyacı bədən çəkisi, məşq intensivliyi və sağlamlıq vəziyyətindən asılıdır. Əzələ inkişafı üçün məşq edən sağlam böyüklərdə çox vaxt gündə 1.4-2.0 q/kq aralığı istifadə olunur. Bu ümumi məlumatdır, fərdi tibbi tövsiyə deyil.",
"yağ":"Yağ azaltmaq üçün davamlı, mülayim kalori kəsiri, güc məşqi, gündəlik hərəkət və yuxu əsasdır. Kəskin pəhrizlərdən qaç. Hədəfi sağlam və davamlı tempdə qur."
};
function reply(text){const low=text.toLowerCase();if(low.includes("protein"))return advice.protein;if(low.includes("yağ")||low.includes("arıq"))return advice.yağ;if(low.includes("əzələ")||low.includes("məşq")||low.includes("proqram"))return advice.əzələ;return "Mən hazırda lokal demo rejimindəyəm. Bu sual üçün real, fərdiləşdirilmiş cavab vermək məqsədilə AI API inteqrasiyası lazımdır. Profil bölməsində məlumatlarını dolduraraq demo planını fərdiləşdirə bilərsən."}
function sendMessage(text){if(!text.trim())return;const chat=$("#chat");const u=document.createElement("div");u.className="bubble user";u.textContent=text;chat.append(u);const b=document.createElement("div");b.className="bubble bot";b.textContent=reply(text);chat.append(b);chat.scrollTop=chat.scrollHeight}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();sendMessage($("#chatInput").value);$("#chatInput").value=""});
$$("[data-prompt]").forEach(b=>b.addEventListener("click",()=>sendMessage(b.dataset.prompt)));
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const p={age:$("#age").value,height:$("#height").value,weight:$("#weight").value,gender:$("#gender").value,activity:$("#activity").value,goal:$("#goal").value};localStorage.setItem("fitai-profile",JSON.stringify(p));$("#homeWeight").textContent=p.weight+" kg";$("#planTitle").textContent=p.goal==="fat"?"Full body + kardio":p.goal==="recomp"?"Full body · balans":"Sinə + triceps";toast("Profil yadda saxlanıldı ✓");showTab("home")});
function loadProfile(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");if(p){Object.entries(p).forEach(([k,v])=>{const el=$("#"+k);if(el)el.value=v});$("#homeWeight").textContent=p.weight+" kg";$("#planTitle").textContent=p.goal==="fat"?"Full body + kardio":p.goal==="recomp"?"Full body · balans":"Sinə + triceps"}}
const d=new Date();$("#today").textContent=d.toLocaleDateString("az-AZ",{day:"numeric",month:"long",year:"numeric"}).toUpperCase();renderExercises();updateWater();loadProfile();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

// Diet planner and food-photo analysis prototype.
let selectedFoodImage = null;
const foodPhotoInput = $("#foodPhoto");
if (foodPhotoInput) {
  foodPhotoInput.addEventListener("change", () => {
    const file = foodPhotoInput.files && foodPhotoInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast("Zəhmət olmasa şəkil faylı seç."); return; }
    if (file.size > 12 * 1024 * 1024) { toast("Şəkil 12 MB-dan kiçik olmalıdır."); foodPhotoInput.value=""; return; }
    selectedFoodImage = file;
    const preview = $("#foodPreview");
    preview.src = URL.createObjectURL(file);
    preview.hidden = false;
    $("#analyzeFood").disabled = false;
    $("#foodAnalysis").textContent = "Şəkil yükləndi. Yeməyin adını və porsiya miqdarını qeyd et, sonra analiz düyməsinə bas.";
  });
}
const analyzeFoodButton = $("#analyzeFood");
if (analyzeFoodButton) {
  analyzeFoodButton.addEventListener("click", () => {
    if (!selectedFoodImage) return;
    const description = $("#foodDescription").value.trim();
    const portion = $("#foodPortion").value.trim();
    $("#foodAnalysis").textContent =
      "Şəkil analiz üçün hazırdır.\n" +
      (description ? "Yemək: " + description + "\n" : "") +
      (portion ? "Porsiya: " + portion + "\n" : "") +
      "\nHazırkı prototip şəkli seçir və məlumatları toplayır, lakin real AI görüntü analizi hələ qoşulmayıb. Dəqiq kalori, protein, karbohidrat və yağ hesablaması üçün şəkil təhlükəsiz backend üzərindən multimodal AI modelinə göndərilməlidir. API açarını iPhone tətbiqinin içində saxlamaq olmaz.";
    toast("Şəkil analiz üçün hazırlandı");
  });
}
const makeDietPlanButton = $("#makeDietPlan");
if (makeDietPlanButton) {
  makeDietPlanButton.addEventListener("click", () => {
    const p = JSON.parse(localStorage.getItem("fitai-profile") || "null");
    const goal = p?.goal || "muscle";
    const weight = Number(p?.weight || 75);
    const proteinLow = Math.round(weight * 1.4);
    const proteinHigh = Math.round(weight * 2.0);
    const goalText = goal === "fat" ? "yağ azaltma" : goal === "recomp" ? "bədən kompozisiyasını yaxşılaşdırma" : "əzələ artırma";
    $("#dietPlanResult").textContent =
      "Demo menyu · Məqsəd: " + goalText + "\n\n" +
      "Səhər: 2 yumurta, yulaf və qatıq\n" +
      "Nahar: toyuq filesi, düyü və tərəvəz\n" +
      "Ara yemək: meyvə və kəsmik\n" +
      "Şam: balıq və ya paxlalılar, kartof və salat\n\n" +
      "Ümumi protein üçün nümunə aralıq: " + proteinLow + "–" + proteinHigh + " q/gün (sağlam, məşq edən böyüklər üçün ümumi istinad; fərdi tibbi tövsiyə deyil).\n" +
      "Kalori hədəfi yaş, boy, çəki, aktivlik və məqsəd əsasında ayrıca hesablanmalıdır. Bu menyu hələ AI tərəfindən yaradılmır.";
  });
}
