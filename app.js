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
let personalLoads=JSON.parse(localStorage.getItem("vyron-personal-loads")||"{}");
function updateProgress(){const done=(checked[selectedWorkoutDay]||[]).length;const total=currentWorkoutDays()[selectedWorkoutDay].items.length;const summary=$("#workoutSummary");if(summary)summary.dataset.progress=`${done}/${total} tamamlandı`;}

const loadFactors={
"Bench Press":0.18,"Incline Dumbbell Press":0.055,"Chest Press Machine":0.20,"Cable Fly":0.035,"Triceps Pushdown":0.055,
"Lat Pulldown":0.20,"Seated Cable Row":0.17,"Chest-Supported Row":0.055,"Face Pull":0.04,"Dumbbell Curl":0.03,
"Seated Shoulder Press":0.045,"Dumbbell Shoulder Press":0.04,"Dumbbell Lateral Raise":0.02,"Reverse Pec Deck":0.055,"Dumbbell Shrug":0.10,
"EZ-Bar Curl":0.075,"Hammer Curl":0.03,"Cable Triceps Extension":0.05,"Overhead Triceps Extension":0.035,
"Leg Press":0.50,"Goblet Squat":0.09,"Romanian Deadlift":0.18,"Dumbbell Romanian Deadlift":0.14,"Leg Curl":0.10,"Standing Calf Raise":0.12,
"Step-up":0.035,"Push-up (uyğun variant)":0
};
function suggestedWorkingLoad(name){
 const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");
 if(!p||!Number(p.weight)||!(name in loadFactors))return null;
 const f=loadFactors[name];if(f===0)return "Bədən çəkisi ilə";
 const exp=p.trainingExperience||"beginner";
 const factor={beginner:0.70,novice:0.85,intermediate:1,advanced:1.10}[exp]||0.70;
 const kg=Number(p.weight)*f*factor;
 const perHand=["Incline Dumbbell Press","Chest-Supported Row","Dumbbell Curl","Seated Shoulder Press","Dumbbell Shoulder Press","Dumbbell Lateral Raise","Dumbbell Shrug","Hammer Curl","Dumbbell Romanian Deadlift","Step-up"].includes(name);
 const step=kg<5?0.5:2.5;
 const value=Math.max(1,Math.round(kg/step)*step);
 return `İlkin təxmin: ${value} kg${perHand?" / əl":""}`;
}
function renderExercises(){
 const days=currentWorkoutDays();selectedWorkoutDay=Math.min(selectedWorkoutDay,days.length-1);const day=days[selectedWorkoutDay];
 $("#workoutDayLabel").textContent=day.label;$("#workoutDayTitle").textContent=day.title;$("#workoutDayDesc").textContent=day.desc;$("#workoutDayType").textContent=day.type;
 $("#workoutSummary").innerHTML=day.summary.map(x=>`<span>${x}</span>`).join("");
 const list=$("#exerciseList");list.innerHTML="";const done=checked[selectedWorkoutDay]||[];
 day.items.forEach((e,i)=>{const row=document.createElement("div");row.className="exercise";const estimate=suggestedWorkingLoad(e[0]);const saved=personalLoads[e[0]];const initial=saved!==undefined?saved:(estimate?Number((estimate.match(/[0-9]+(?:[.,][0-9]+)?/)||[])[0]?.replace(",",".")):"");const perHand=["Incline Dumbbell Press","Chest-Supported Row","Dumbbell Curl","Seated Shoulder Press","Dumbbell Shoulder Press","Dumbbell Lateral Raise","Dumbbell Shrug","Hammer Curl","Dumbbell Romanian Deadlift","Step-up"].includes(e[0]);row.innerHTML=`<div class="num">${String(i+1).padStart(2,"0")}</div><div class="exercise-main"><button type="button" class="exercise-info"><b>${e[0]} <span class="detail-hint">ⓘ</span></b><small>${e[2]} · ${e[1]} · Ətraflı bax</small></button><label class="load-entry">İşçi çəki ${perHand?"(hər əl)":""} · kq<input class="personal-load-input" type="number" min="0" max="500" step="0.5" inputmode="decimal" placeholder="${estimate?estimate.replace("İlkin təxmin: ","").replace(" kg / əl","").replace(" kg",""):"Çəkini daxil et"}" value="${initial}"></label><small class="load-hint">${saved!==undefined?"Sənin qeyd etdiyin çəki":(estimate||"İlk setdə yüngül çəkidən başla")}</small></div><input type="checkbox" ${done.includes(i)?"checked":""} aria-label="${e[0]} tamamlandı">`;row.querySelector(".exercise-info").addEventListener("click",()=>openExerciseGuide(e[0],e[2]));row.querySelector(".personal-load-input").addEventListener("change",ev=>{const v=ev.target.value.trim();if(v==="")delete personalLoads[e[0]];else personalLoads[e[0]]=Number(v);localStorage.setItem("vyron-personal-loads",JSON.stringify(personalLoads));const hint=row.querySelector(".load-hint");hint.textContent=v===""?(estimate||"İlk setdə yüngül çəkidən başla"):"Sənin qeyd etdiyin çəki yadda saxlanıldı";});row.querySelector('input[type="checkbox"]').addEventListener("change",ev=>{const current=checked[selectedWorkoutDay]||[];checked[selectedWorkoutDay]=ev.target.checked?[...current,i]:current.filter(x=>x!==i);localStorage.setItem("fitai-checks-by-day",JSON.stringify(checked));updateProgress()});list.append(row)});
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
function profileFromForm(){return {age:$("#age").value,height:$("#height").value,weight:$("#weight").value,gender:$("#gender").value,activity:$("#activity").value,goal:$("#goal").value,trainingExperience:$("#trainingExperience").value};}
function saveProfile(p){localStorage.setItem("fitai-profile",JSON.stringify(p));$("#homeWeight").textContent=p.weight+" kg";updatePersonalTargets();renderExercises();updateWater();}
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();saveProfile(profileFromForm());toast("Profil və işçi çəkilər yeniləndi ✓");showTab("home")});
function loadProfile(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");if(p){Object.entries(p).forEach(([k,v])=>{const el=$("#"+k);if(el)el.value=v});$("#homeWeight").textContent=p.weight+" kg";}}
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
 e.preventDefault();const p={age:$("#startAge").value,height:$("#startHeight").value,weight:$("#startWeight").value,gender:$("#startGender").value,activity:$("#startActivity").value,goal:document.querySelector('input[name="goal"]:checked').value,trainingExperience:$("#startExperience").value};
 saveProfile(p);$("#onboarding").hidden=true;localStorage.setItem("fitai-onboarded-v7","1");toast("Şəxsi VYRON planın hazırdır!");
}
$("#onboardingForm")?.addEventListener("submit",completeOnboarding);
const saved=getProfile();
if(!saved||!localStorage.getItem("fitai-onboarded-v7")){$("#onboarding").hidden=false;}

const exerciseGuides={
"Bench Press":{setup:"Skamyada uzan. Ayaqlar yerə möhkəm bassın, kürək və omba skamyada qalsın. Ştanqı çiyin enindən bir qədər geniş tut.",steps:["Ştanqı rəfdən çıxarıb sinənin üst xəttinə gətir.","Dirsəkləri nəzarətlə bükərək ştanqı sinənin orta hissəsinə endir.","Biləkləri dirsəklərin üstündə saxla, belini həddindən artıq qövsələmə.","Ayaqları yerə basaraq ştanqı yuxarı itələ; dirsəkləri kilidləməyə məcbur etmə."],breathing:"Endirərkən nəfəs al, yuxarı itələyərkən nəfəs ver.",mistakes:["Ştanqı sinəyə çırpmaq","Ombanı skamyadan qaldırmaq","Biləkləri geriyə qatlamaq"],muscles:"Sinə, triceps, ön çiyin",type:"press"},
"Incline Dumbbell Press":{setup:"Skamyanı təxminən 20–30° qaldır. Qantelləri sinənin yuxarı hissəsi yanında tut, ayaqlar yerə bassın.",steps:["Qantelləri çiyinlərin üstündə sabitləşdir.","Dirsəkləri nəzarətlə aşağı və bir qədər kənara endir.","Qantelləri yuxarı qaldır, bir-birinə çırpma.","Hərəkət boyu biləkləri düz saxla."],breathing:"Endirərkən nəfəs al, qaldırarkən nəfəs ver.",mistakes:["Skamyanı həddən artıq dik etmək","Çiyinləri qulaqlara qaldırmaq","Qantelləri nəzarətsiz endirmək"],muscles:"Üst sinə, triceps, ön çiyin",type:"press"},
"Chest Press Machine":{setup:"Oturacağı elə tənzimlə ki, tutacaqlar sinənin orta xəttində olsun. Kürəyini söykə, ayaqları yerə qoy.",steps:["Tutacaqları rahat, möhkəm tut.","Dirsəkləri nəzarətlə arxaya apar, çiyinləri həddən artıq dartma.","Tutacaqları irəli itələ.","Yavaş-yavaş başlanğıc vəziyyətinə qayıt."],breathing:"İtələyərkən nəfəs ver, geri qayıdarkən al.",mistakes:["Belini söykənəcəkdən ayırmaq","Həddən artıq ağır çəki seçmək","Dirsəkləri sərt kilidləmək"],muscles:"Sinə, triceps, ön çiyin",type:"press"},
"Cable Fly":{setup:"Kabel tutacaqlarını çiyin səviyyəsinə gətir. Bir ayağı öndə saxla, dirsəkləri azca bük.",steps:["Sinəni açıq və gövdəni sabit saxla.","Qolları geniş qövs boyunca ön tərəfdə birləşdir.","Sinə əzələsini sıx, çiyinləri qabağa salma.","Eyni qövslə yavaş başlanğıca qayıt."],breathing:"Qolları birləşdirərkən nəfəs ver, açarkən al.",mistakes:["Dirsəkləri tam düzəltmək","Bədəni yellətmək","Həddən artıq ağır çəki"],muscles:"Sinə",type:"fly"},
"Triceps Pushdown":{setup:"Kabelin qarşısında dayan. Dirsəkləri gövdənin yanına yaxın saxla, çiyinləri rahat burax.",steps:["Dirsəkləri sabit saxlayaraq tutacağı aşağı itələ.","Aşağıda triceps əzələsini qısa sıx.","Biləkləri neytral saxla.","Nəzarətlə başlanğıca qayıt."],breathing:"Aşağı itələyərkən nəfəs ver, qayıdarkən al.",mistakes:["Dirsəkləri irəli-geri oynatmaq","Bədən çəkisi ilə basmaq","Çiyinləri qaldırmaq"],muscles:"Triceps",type:"pushdown"},
"Lat Pulldown":{setup:"Diz dayağını budlarına uyğunlaşdır. Çubuğu çiyin enindən bir qədər geniş tut, gövdəni azca arxaya əy.",steps:["Çiyinləri aşağı sal və kürək sümüklərini bir-birinə yaxınlaşdır.","Çubuğu sinənin yuxarı hissəsinə doğru çək.","Dirsəkləri aşağı yönəlt.","Çubuğu yavaş-yavaş yuxarı burax; bədəni yellətmə."],breathing:"Çəkərkən nəfəs ver, yuxarı buraxarkən al.",mistakes:["Çubuğu boynun arxasına çəkmək","Bədəni həddən artıq arxaya atmaq","Hərəkəti qolla edib kürəyi sıxmamaq"],muscles:"Latissimus, kürəyin orta hissəsi, biceps",type:"pull"},
"Seated Cable Row":{setup:"Ayaqları platformaya yerləşdir, dizləri azca bük. Kürəyi neytral, sinəni açıq saxla.",steps:["Tutacağı qarın istiqamətinə çək.","Dirsəkləri gövdəyə yaxın apar, kürək sümüklərini yığ.","Gövdəni geriyə atma.","Qolları nəzarətlə irəli uzat."],breathing:"Çəkərkən nəfəs ver, irəli uzanarkən al.",mistakes:["Belin yumrulanması","Hərəkətdə gövdəni yellətmək","Çiyinləri qulaqlara qaldırmaq"],muscles:"Kürəyin orta hissəsi, latissimus, biceps",type:"row"},
"Chest-Supported Row":{setup:"Sinəni maili skamyaya söykə, ayaqları sabit saxla. Qantelləri aşağıda sərbəst tut.",steps:["Qantelləri omba istiqamətinə çək.","Dirsəkləri gövdəyə yaxın saxla.","Kürək əzələlərini sıx.","Qantelləri yavaş endir."],breathing:"Çəkərkən nəfəs ver, endirərkən al.",mistakes:["Sinəni skamyadan ayırmaq","Qantelləri silkələmək","Çiyinləri qulaqlara çəkmək"],muscles:"Kürək, arxa çiyin, biceps",type:"row"},
"Face Pull":{setup:"Kabeli üz səviyyəsinə qoy, ip tutacağını baş barmaqlar yuxarı istiqamətdə tut.",steps:["İpi üzə doğru çək, əlləri qulaqların yanına apar.","Dirsəkləri kənara aç və arxa çiyinləri sıx.","Gövdəni sabit saxla.","Yavaş başlanğıca qayıt."],breathing:"Çəkərkən nəfəs ver, qayıdarkən al.",mistakes:["Çox ağır çəki seçmək","Bel ilə geriyə əyilmək","Dirsəkləri aşağı salmaq"],muscles:"Arxa çiyin, orta trapez, rotator manjet",type:"pull"},
"Dumbbell Curl":{setup:"Dik dayan, qantelləri yanlarda tut. Dirsəklər gövdənin yanında qalsın.",steps:["Dirsəkləri sabit saxlayaraq qantelləri çiyinə doğru qaldır.","Biləkləri düz saxla.","Yuxarıda biceps-i sıx.","Qantelləri yavaş endir."],breathing:"Qaldırarkən nəfəs ver, endirərkən al.",mistakes:["Bədəni yellətmək","Dirsəkləri irəli aparmaq","Qantelləri sürətlə salmaq"],muscles:"Biceps",type:"curl"},
"Seated Shoulder Press":{setup:"Oturacaqda kürəyi dayağa söykə. Qantelləri çiyin səviyyəsində, biləklər düz tut.",steps:["Qantelləri baş üzərinə nəzarətlə qaldır.","Qabırğaları qabağa çıxarma, beli həddən artıq əymə.","Qantelləri çiyin səviyyəsinə yavaş endir."],breathing:"Yuxarı itələyərkən nəfəs ver, endirərkən al.",mistakes:["Belin həddən artıq qövsələnməsi","Qantelləri bir-birinə çırpmaq","Ağrı verən dərinlikdə enmək"],muscles:"Çiyin, triceps",type:"press"},
"Dumbbell Lateral Raise":{setup:"Dik dayan, qantellər budların yanında. Dirsəkləri azca bük, gövdəni sabit saxla.",steps:["Qantelləri yanlara qaldır, dirsəklər əllərdən azca yuxarı olsun.","Çiyin səviyyəsinə yaxın dayan.","Yavaş və nəzarətlə endir."],breathing:"Qaldırarkən nəfəs ver, endirərkən al.",mistakes:["Bədəni yellətmək","Qantelləri çiyindən çox yuxarı qaldırmaq","Çox ağır qantel seçmək"],muscles:"Yan deltoid",type:"raise"},
"Reverse Pec Deck":{setup:"Sinəni dayağa söykə, tutacaqları çiyin səviyyəsində tut. Dirsəklər azca bükülü qalsın.",steps:["Qolları yanlara və arxaya aç.","Kürəyi həddən artıq qövsələmə.","Arxa çiyinləri sıx, sonra yavaş qayıt."],breathing:"Açarkən nəfəs ver, qayıdarkən al.",mistakes:["Çiyinləri qulaqlara qaldırmaq","Dirsəkləri kilidləmək","Hərəkəti sürətlə etmək"],muscles:"Arxa deltoid, kürəyin yuxarı hissəsi",type:"fly"},
"Dumbbell Shrug":{setup:"Qantelləri yanlarda tut, dik dayan, boyun neytral olsun.",steps:["Çiyinləri düz yuxarı qaldır.","Yuxarıda qısa saxla.","Çiyinləri yavaş aşağı endir."],breathing:"Qaldırarkən nəfəs ver, endirərkən al.",mistakes:["Çiyinləri dairəvi fırlatmaq","Qantelləri yellətmək","Boynu qabağa uzatmaq"],muscles:"Trapez",type:"raise"},
"EZ-Bar Curl":{setup:"EZ ştanqı rahat bucaqdan tut, dirsəkləri gövdəyə yaxın saxla.",steps:["Qarnı yüngül sıxaraq dik dayan.","Ştanqı dirsəkləri sabit saxlayaraq yuxarı qaldır.","Biceps-i sıx, sonra yavaş endir."],breathing:"Qaldırarkən nəfəs ver, endirərkən al.",mistakes:["Bel ilə yellənmək","Dirsəkləri qabağa aparmaq","Biləkləri zorla bükmək"],muscles:"Biceps, brachialis",type:"curl"},
"Hammer Curl":{setup:"Qantelləri ovuclar bir-birinə baxacaq formada tut, dirsəklər yanlarda.",steps:["Qantelləri çiyinlərə doğru qaldır.","Ovucların qarşılıqlı vəziyyətini saxla.","Nəzarətlə endir."],breathing:"Qaldırarkən nəfəs ver, endirərkən al.",mistakes:["Dirsəkləri irəli aparmaq","Bədəni yellətmək","Biləkləri çevirmək"],muscles:"Brachialis, brachioradialis, biceps",type:"curl"},
"Leg Press":{setup:"Bel və oma oturacağa söykənsin. Ayaqları platformada təxminən çiyin enində yerləşdir.",steps:["Platformanı təhlükəsizlik kilidindən çıxar.","Dizləri ayaq barmaqları istiqamətində bükərək endir.","Belin oturacaqdan qalxmadığı nöqtədə dayan.","Dabanlarla itələyərək platformanı geri apar; dizləri sərt kilidləmə."],breathing:"Endirərkən nəfəs al, itələyərkən nəfəs ver.",mistakes:["Dizləri içəri salmaq","Belin oturacaqdan ayrılması","Dizləri kilidləmək"],muscles:"Quadriceps, glute, hamstring",type:"legs"},
"Goblet Squat":{setup:"Bir qanteli sinə önündə iki əllə tut. Ayaqları çiyin enində, barmaqları azca çölə yönəlt.",steps:["Ombanı arxaya və aşağı apar.","Dizləri ayaq barmaqlarının istiqamətində saxla.","Sinəni açıq və dabanları yerdə saxla.","Daban və ayağın orta hissəsindən güc alaraq qalx."],breathing:"Enərkən nəfəs al, qalxarkən nəfəs ver.",mistakes:["Dabanları yerdən qaldırmaq","Dizləri içəri salmaq","Belin yumrulanması"],muscles:"Quadriceps, glute, core",type:"squat"},
"Romanian Deadlift":{setup:"Ştanq və ya qantelləri budların önündə tut. Dizlər azca bükülü, bel neytral.",steps:["Ombanı arxaya itələ, çəkini ayaqlara yaxın saxla.","Arxa budda dartılma hiss olunanadək aşağı en.","Belin neytral vəziyyətini saxla.","Ombanı irəli gətirərək dik dayan."],breathing:"Aşağı enərkən nəfəs al, qalxarkən nəfəs ver.",mistakes:["Belin yumrulanması","Çəkini bədəndən uzaqlaşdırmaq","Hərəkəti çömbəlməyə çevirmək"],muscles:"Hamstring, glute, bel stabilizatorları",type:"hinge"},
"Leg Curl":{setup:"Maşını diz oynağı oxu ilə uyğunlaşdır, yastığı topuqdan bir az yuxarı yerləşdir.",steps:["Ombanı oturacaqda sabit saxla.","Dabanları ombaya doğru çək.","Arxa bud əzələsini sıx.","Yavaş başlanğıca qayıt."],breathing:"Çəkərkən nəfəs ver, açarkən al.",mistakes:["Ombanı qaldırmaq","Hərəkəti silkələmək","Həddən artıq ağır çəki"],muscles:"Hamstring",type:"legs"},
"Standing Calf Raise":{setup:"Ayaq uclarını platformaya qoy, dabanlar kənardan çıxsın. Dəstəkdən tut.",steps:["Dabanları aşağı endirib baldırda yüngül dartılma yarat.","Ayaq ucları üzərinə qalx.","Yuxarıda qısa saxla və yavaş endir."],breathing:"Qalxarkən nəfəs ver, enərkən al.",mistakes:["Yarımdan az amplituda","Dizləri sərt kilidləmək","Sürətlə sıçramaq"],muscles:"Gastrocnemius və soleus",type:"legs"},
"Plank":{setup:"Dirsəklər çiyinlərin altında, ayaq ucları yerdə. Başdan dabana düz xətt yarat.",steps:["Qarnı və oma əzələlərini yüngül sıx.","Belin aşağı düşməsinə və ombanın çox qalxmasına imkan vermə.","Sakit, davamlı nəfəs alaraq mövqeyi saxla."],breathing:"Nəfəsi saxlama; qısa və sakit nəfəs al-ver.",mistakes:["Belin sallanması","Ombanı həddən artıq qaldırmaq","Nəfəsi saxlamaq"],muscles:"Core, qarın, çiyin stabilizatorları",type:"core"},
"Dead Bug":{setup:"Arxası üstə uzan, qolları tavana qaldır, dizləri 90° bük. Belin təbii vəziyyətini saxla.",steps:["Qarnı sıxaraq bir qolu baş arxasına, əks ayağı irəli uzat.","Belin yerdən ayrılmasına imkan vermə.","Başlanğıca qayıt və tərəfləri dəyiş."],breathing:"Ətrafları uzadarkən nəfəs ver, qayıdarkən al.",mistakes:["Belin qövsələnməsi","Hərəkəti sürətlə etmək","Hərəkət amplitudasını nəzarətsiz böyütmək"],muscles:"Dərin qarın əzələləri, core",type:"core"},
"Treadmill Walk":{setup:"Qaçış zolağında rahat temp seç, bədəni dik saxla və baxışı irəli yönəlt.",steps:["Əvvəl 3–5 dəqiqə yavaş isinmə et.","Sürəti danışa biləcəyin, amma bir qədər nəfəsi artıran tempə gətir.","Addımları təbii at, tutacaqlardan asılı qalma.","Sonda 3–5 dəqiqə tempi azaldaraq soyuma et."],breathing:"Ritmik və rahat nəfəs al-ver.",mistakes:["Birdən yüksək sürət seçmək","Tutacaqlardan asılı qalmaq","İsinmədən intensivliyə başlamaq"],muscles:"Ürək-damar sistemi, ayaq əzələləri",type:"cardio"},
"Velotrenajor":{setup:"Oturacağı elə tənzimlə ki, pedal aşağı nöqtədə olarkən diz azca bükülü qalsın.",steps:["3–5 dəqiqə yüngül tempdə isin.","Rahat, davamlı pedal çevir.","Çiyinləri rahat və gövdəni sabit saxla.","Sonda tempi azaldaraq soyuma et."],breathing:"Rahat və ritmik nəfəs al-ver.",mistakes:["Oturacağın çox alçaq olması","Dizləri sərt kilidləmək","İlk dəqiqədən yüksək müqavimət seçmək"],muscles:"Quadriceps, hamstring, glute və ürək-damar sistemi",type:"cardio"}
};
function guideSvg(type){
 const arrows={press:"M72 50 L72 18 M64 26 L72 18 L80 26",pull:"M72 18 L72 50 M64 42 L72 50 L80 42",squat:"M72 18 L72 44 M63 36 L72 44 L81 36",hinge:"M72 20 L91 40 M83 40 L91 40 L91 32",curl:"M72 48 Q94 36 82 20",raise:"M72 48 L48 25 M72 48 L96 25",fly:"M72 48 L38 28 M72 48 L106 28",row:"M72 20 L72 48 M64 40 L72 48 L80 40",pushdown:"M72 18 L72 50 M64 42 L72 50 L80 42",legs:"M72 18 L72 48",core:"M42 38 L102 38",cardio:"M42 38 L102 38"};
 const a=arrows[type]||arrows.press;
 return `<svg viewBox="0 0 144 76" role="img" aria-label="Hərəkətin sxematik icra istiqaməti"><g fill="none" stroke="#B6F36B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="72" cy="9" r="6"/><path d="M72 16 L72 38 M72 24 L54 33 M72 24 L90 33 M72 38 L58 61 M72 38 L86 61"/><path d="${a}"/></g><path d="M14 67 H130" stroke="#405341" stroke-width="1"/></svg>`;
}
function openExerciseGuide(name,group){
 const g=exerciseGuides[name]||{setup:"Avadanlığı bədən ölçünə uyğunlaşdır, sabit duruş al və hərəkətə yüngül çəkidən başla.",steps:["Hərəkəti tələsmədən, nəzarətli amplituda ilə icra et.","Hədəf əzələni işə sal, gövdəni sabit saxla.","Təkrarın hər iki mərhələsində çəkini nəzarətdə saxla."],breathing:"Güc sərf etdiyin mərhələdə nəfəs ver, geri qayıdarkən nəfəs al.",mistakes:["Həddən artıq ağır çəki seçmək","Hərəkəti sürətlə və impulsla etmək","Ağrıya baxmayaraq davam etmək"],muscles:group,type:"press"};
 $("#exerciseModalTitle").textContent=name;$("#exerciseMuscles").textContent="Hədəf əzələlər: "+g.muscles;
 $("#exerciseVisual").innerHTML=`<div class="visual-stage"><span>HƏRƏKƏT SXEMİ</span>${guideSvg(g.type)}<small>İstiqamət və bədən mövqeyi üçün sadə sxem</small></div>`;
 $("#exerciseSetup").textContent=g.setup;
 $("#exerciseSteps").innerHTML=g.steps.map(x=>`<li>${x}</li>`).join("");
 $("#exerciseBreathing").textContent=g.breathing;
 $("#exerciseMistakes").innerHTML=g.mistakes.map(x=>`<li>${x}</li>`).join("");
 $("#exerciseSafety").textContent="Təxmini işçi çəki yalnız başlanğıc göstəricisidir, bədən çəkisi güc səviyyəsini dəqiq göstərmir. İlk setdə yüngül çəki ilə yoxla. Təhlükəsizlik: əvvəlcə texnikanı öyrən. Ağrı, keyimə və ya başgicəllənmə olarsa dayan. Şübhən varsa məşqçidən canlı texniki yoxlama istə.";
 $("#exerciseModal").hidden=false;document.body.classList.add("modal-open");
}
function closeExerciseGuide(){$("#exerciseModal").hidden=true;document.body.classList.remove("modal-open");}
$$("[data-close-exercise]").forEach(x=>x.addEventListener("click",closeExerciseGuide));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#exerciseModal").hidden)closeExerciseGuide();});
