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
const fatWorkoutDays=[
{label:"1-Cİ GÜN · FULL BODY",title:"Bütün bədən + yüngül kardio",desc:"Böyük əzələ qrupları və ümumi aktivlik",type:"GÜC + KARDİO",summary:["⏱ 45–60 dəq","▣ 5 hərəkət","↗ Orta"],items:[["Goblet Squat","3 set × 10–12 təkrar","Ayaq"],["Chest Press Machine","3 set × 10–12 təkrar","Sinə"],["Lat Pulldown","3 set × 10–12 təkrar","Kürək"],["Dumbbell Romanian Deadlift","2 set × 10 təkrar","Arxa bud"],["Treadmill Walk","10–15 dəq rahat temp","Kardio"]]},
{label:"2-Cİ GÜN · CARDIO",title:"Kardio + qarın",desc:"Aşağı təsirli dözümlülük məşqi",type:"KARDİO",summary:["⏱ 30–40 dəq","▣ 4 blok","↗ Aşağı-orta"],items:[["Sürətli yeriş","20–25 dəq danışıq tempində","Kardio"],["Velotrenajor","8–10 dəq rahat temp","Kardio"],["Dead Bug","3 set × 10 hər tərəf","Core"],["Plank","3 set × 20–30 san","Core"]],note:"Başlanğıcda orta temp seç. Nəfəsin çox daralarsa tempi azalt."},
{label:"3-CÜ GÜN · FULL BODY",title:"Bütün bədən + güc",desc:"Əsas əzələ qruplarına nəzarətli yük",type:"GÜC",summary:["⏱ 45–55 dəq","▣ 5 hərəkət","↗ Orta"],items:[["Leg Press","3 set × 10–12 təkrar","Ayaq"],["Incline Dumbbell Press","3 set × 10 təkrar","Sinə"],["Seated Cable Row","3 set × 10–12 təkrar","Kürək"],["Dumbbell Shoulder Press","2 set × 10 təkrar","Çiyin"],["Glute Bridge","3 set × 12 təkrar","Glute"]]},
{label:"4-CÜ GÜN · ACTIVE",title:"Aktiv bərpa",desc:"Yüngül hərəkət və elastiklik",type:"BƏRPA",summary:["⏱ 20–30 dəq","▣ Rahat temp","↗ Aşağı"],items:[["Rahat gəzinti","15–20 dəq","Aktiv bərpa"],["Mobilizasiya","5–10 dəq","Elastiklik"]]},
{label:"5-Cİ GÜN · FULL BODY",title:"Bütün bədən + kardio",desc:"Güc və dözümlülüyün birləşməsi",type:"GÜC + KARDİO",summary:["⏱ 45–60 dəq","▣ 5 hərəkət","↗ Orta"],items:[["Step-up","3 set × 10 hər ayaq","Ayaq"],["Push-up (uyğun variant)","3 set × 8–12 təkrar","Sinə"],["Lat Pulldown","3 set × 10–12 təkrar","Kürək"],["Dumbbell Curl","2 set × 12 təkrar","Biceps"],["Velotrenajor","10–15 dəq rahat temp","Kardio"]]},
{label:"6-CI GÜN · CARDIO",title:"Uzun yeriş",desc:"Davamlı, aşağı təsirli kardio",type:"KARDİO",summary:["⏱ 30–45 dəq","▣ 1 əsas blok","↗ Aşağı-orta"],items:[["Yeriş / velotrenajor","30–40 dəq rahat-orta temp","Kardio"]]},
{label:"7-Cİ GÜN · REST",title:"İstirahət",desc:"Bərpa və yuxu",type:"BƏRPA",summary:["⏱ İstəyə bağlı","▣ Tam istirahət","↗ Aşağı"],items:[["Yüngül gəzinti","İstəyə bağlı 10–15 dəq","Aktiv bərpa"]],note:"İstirahət gününü günah kimi görmə. Bərpa proqramın bir hissəsidir."}
];
function currentWorkoutDays(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");return p?.goal==="fat"?fatWorkoutDays:workoutDays;}
let selectedWorkoutDay=0;
let checked=JSON.parse(localStorage.getItem("fitai-checks-by-day")||"{}");
function updateProgress(){const done=(checked[selectedWorkoutDay]||[]).length;const total=currentWorkoutDays()[selectedWorkoutDay].items.length;const summary=$("#workoutSummary");if(summary)summary.dataset.progress=`${done}/${total} tamamlandı`;}
function renderExercises(){
 const days=currentWorkoutDays();selectedWorkoutDay=Math.min(selectedWorkoutDay,days.length-1);const day=days[selectedWorkoutDay];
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
let waterMl=Number(localStorage.getItem("fitai-water-ml")||0);
function updateWater(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");const kg=Number(p?.weight||75);const goal=Math.round(kg*33);const pct=Math.min(100,Math.round(waterMl/goal*100));const litres=(waterMl/1000).toFixed(2);const target=(goal/1000).toFixed(1);
 const count=$("#waterCount");if(count)count.textContent=`${litres} / ${target} L`;
 const l=$("#waterLitres");if(l)l.textContent=`${litres} L`;const gt=$("#waterGoalText");if(gt)gt.textContent=`/ ${target} L hədəf`;
 const pc=$("#waterPercent");if(pc)pc.textContent=`${pct}%`;const bar=$("#waterProgressBar");if(bar)bar.style.width=pct+"%";const gauge=$(".water-gauge");if(gauge)gauge.style.background=`conic-gradient(var(--lime) ${pct*3.6}deg,#304235 0deg)`;
 const rem=$("#waterRemaining");if(rem)rem.textContent=waterMl>=goal?"Gündəlik hədəfə çatdın!":`Hədəfə ${Math.max(0,goal-waterMl)} ml qalıb`;
 localStorage.setItem("fitai-water-ml",String(waterMl));
}
$$("[data-water]").forEach(b=>b.addEventListener("click",()=>{waterMl=Math.min(6000,waterMl+Number(b.dataset.water));updateWater();}));
$("#resetWater")?.addEventListener("click",()=>{waterMl=0;updateWater();});
$("#waterPlus")?.addEventListener("click",()=>{waterMl+=250;updateWater()});$("#waterMinus")?.addEventListener("click",()=>{waterMl=Math.max(0,waterMl-250);updateWater()});
function profileFromForm(){return {age:$("#age").value,height:$("#height").value,weight:$("#weight").value,gender:$("#gender").value,activity:$("#activity").value,goal:$("#goal").value};}
function saveProfile(p){localStorage.setItem("fitai-profile",JSON.stringify(p));$("#homeWeight").textContent=p.weight+" kg";updatePersonalTargets();renderExercises();updateWater();}
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();saveProfile(profileFromForm());toast("Profil və hədəflər yeniləndi ✓");showTab("home")});
function loadProfile(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");if(p){Object.entries(p).forEach(([k,v])=>{const el=$("#"+k);if(el)el.value=v});$("#homeWeight").textContent=p.weight+" kg";}}
$("#finishWorkout").addEventListener("click",()=>{const done=(checked[selectedWorkoutDay]||[]).length;const total=currentWorkoutDays()[selectedWorkoutDay].items.length;if(done===0){toast("Əvvəl hərəkətləri tamamla.");return}toast(done===total?"Günün məşqi tamamlandı! 💪":"İrəliləyiş yadda saxlanıldı.");});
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
const d=new Date();$("#today").textContent=d.toLocaleDateString("az-AZ",{day:"numeric",month:"long",year:"numeric"}).toUpperCase();renderExercises();loadProfile();updatePersonalTargets();updateWater();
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

function getProfile(){return JSON.parse(localStorage.getItem("fitai-profile")||"null");}
function calculateTargets(p){
 const age=Number(p.age),height=Number(p.height),weight=Number(p.weight),factor=Number(p.activity||1.375);
 if(!age||!height||!weight)return null;
 const bmr=10*weight+6.25*height-5*age+(p.gender==="female"?-161:5);
 const tdee=bmr*factor;
 let calories=tdee;
 if(p.goal==="fat")calories=Math.max(p.gender==="female"?1200:1500,tdee-350);
 if(p.goal==="muscle")calories=tdee+200;
 const protein=Math.round(weight*(p.goal==="fat"?1.8:1.7));
 const fat=Math.round(weight*0.8);
 const carbs=Math.max(0,Math.round((calories-protein*4-fat*9)/4));
 const water=Math.round(weight*33);
 return {bmr:Math.round(bmr),tdee:Math.round(tdee),calories:Math.round(calories),protein,fat,carbs,water};
}
function renderMenu(goal){
 const menus={
 fat:[["Səhər yeməyi","Yumurta, yulaf, qatıq və giləmeyvə","350–450 kcal"],["Ara yemək","Kəsmik və bir porsiya meyvə","150–220 kcal"],["Nahar","Toyuq filesi, qarabaşaq və böyük salat","450–550 kcal"],["Ara yemək","Kefir və badam","150–200 kcal"],["Şam yeməyi","Balıq, tərəvəz və az porsiya kartof","400–500 kcal"]],
 muscle:[["Səhər yeməyi","Yulaf, süd, yumurta və banan","550–650 kcal"],["Ara yemək","Qatıq, qoz və meyvə","250–300 kcal"],["Nahar","Toyuq və ya mal əti, düyü və tərəvəz","650–750 kcal"],["Məşqdən sonra","Kəsmik və banan","250–350 kcal"],["Şam yeməyi","Balıq, kartof və salat","550–650 kcal"]],
 recomp:[["Səhər yeməyi","Yumurta, tam taxıllı çörək və tərəvəz","400–500 kcal"],["Ara yemək","Qatıq və meyvə","150–220 kcal"],["Nahar","Toyuq, düyü və tərəvəz","500–600 kcal"],["Ara yemək","Kəsmik və bir ovuc qoz","200–250 kcal"],["Şam yeməyi","Balıq və ya paxlalı, salat və kartof","450–550 kcal"]]
 };
 $("#dailyMenu").innerHTML=menus[goal].map(x=>`<div class="meal"><div><b>${x[0]}</b><small>${x[1]}</small></div><strong>${x[2]}</strong></div>`).join("");
}
function updatePersonalTargets(){
 const p=getProfile();if(!p)return;const t=calculateTargets(p);if(!t)return;
 const goalNames={fat:"Arıqlama planı",muscle:"Əzələ artırma planı",recomp:"Bədən kompozisiyası planı"};
 $("#nutritionGoalText").textContent=goalNames[p.goal]+" · profil göstəricilərinə əsasən";
 $("#dailyCalorieTarget").textContent=t.calories.toLocaleString("az-AZ");$("#bmrValue").textContent=t.bmr.toLocaleString("az-AZ")+" kcal";$("#tdeeValue").textContent=t.tdee.toLocaleString("az-AZ")+" kcal";
 $("#proteinTarget").textContent=t.protein+" g";$("#carbTarget").textContent=t.carbs+" g";$("#fatTarget").textContent=t.fat+" g";
 $("#calorieAdvice").textContent=p.goal==="fat"?"TDEE-dən təxminən 350 kcal aşağı, mülayim kəsir.":p.goal==="muscle"?"TDEE üzərinə təxminən 200 kcal əlavə olunub.":"Təxmini saxlayıcı kalori; nəticəyə görə tənzimlə.";
 $("#menuGoalBadge").textContent=goalNames[p.goal].toUpperCase();$("#homeCalories").innerHTML=`0 <small>/ ${t.calories.toLocaleString("az-AZ")}</small>`;$("#homeProtein").innerHTML=`0 <small>/ ${t.protein} g</small>`;
 $("#homeCalorieBar").style.width="0%";$("#homeProteinBar").style.width="0%";
 renderMenu(p.goal);updateWater();
}
$("#makeDietPlan")?.addEventListener("click",()=>{renderMenu(getProfile()?.goal||"recomp");toast("Menyu məqsədinə uyğun yeniləndi");});
function completeOnboarding(e){
 e.preventDefault();const p={age:$("#startAge").value,height:$("#startHeight").value,weight:$("#startWeight").value,gender:$("#startGender").value,activity:$("#startActivity").value,goal:document.querySelector('input[name="goal"]:checked').value};
 saveProfile(p);$("#onboarding").hidden=true;localStorage.setItem("fitai-onboarded","1");toast("Şəxsi FITAI planın hazırdır!");
}
$("#onboardingForm")?.addEventListener("submit",completeOnboarding);
const saved=getProfile();
if(!saved||!localStorage.getItem("fitai-onboarded")){$("#onboarding").hidden=false;}
