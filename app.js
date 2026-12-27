const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const lang=localStorage.getItem("vyron-lang")||"az";
const rows=`Əsas|Home|Главная
Məşq|Workout|Тренировка
Qida|Food|Питание
Profil|Profile|Профиль
Profilim|My profile|Мой профиль
Qidalanma|Nutrition|Питание
Məşq planı|Workout plan|План тренировок
Ad|First name|Имя
Soyad|Last name|Фамилия
E-poçt|Email|Эл. почта
Telefon nömrəsi|Phone|Телефон
Yaş|Age|Возраст
Boy (sm)|Height (cm)|Рост (см)
Çəki (kq)|Weight (kg)|Вес (кг)
Cins|Sex|Пол
Kişi|Male|Мужской
Qadın|Female|Женский
Aktivlik səviyyəsi|Activity level|Уровень активности
Gündəlik aktivlik|Daily activity|Активность
Əsas məqsəd|Main goal|Главная цель
Arıqlamaq|Lose weight|Похудеть
Bədən yığmaq|Build muscle|Набрать мышцы
Formada qalmaq|Stay fit|Держать форму
Məqsədin nədir?|What is your goal?|Какая у вас цель?
Məşq təcrübəsi|Training experience|Опыт тренировок
Mənim planımı hazırla|Create my plan|Составить мой план
Məlumatları yadda saxla|Save|Сохранить
Bugünkü plan|Today's plan|План на сегодня
Məşq planına keç|Go to workout|К тренировке
Gündəlik göstəricilər|Daily stats|Показатели за день
Qəbul edilən kalori|Calories eaten|Калории
Su qəbulu|Water|Вода
Son qeyd edilən çəki|Last weight|Последний вес
Həftəlik məşq hədəfi|Weekly goal|Цель недели
Həftəlik məşq sayı|Workouts per week|Тренировок в неделю
3 gün|3 days|3 дня
4 gün|4 days|4 дня
5 gün|5 days|5 дней
Həftəlik planı yadda saxla|Save weekly plan|Сохранить план
Günün məşqini tamamla|Finish workout|Завершить тренировку
Protein / gün|Protein / day|Белок / день
Karbohidrat / gün|Carbs / day|Углеводы / день
Yağ / gün|Fat / day|Жиры / день
Qidanı gündəliyə əlavə et|Add meal|Добавить еду
Səhər yeməyi|Breakfast|Завтрак
Nahar|Lunch|Обед
Şam yeməyi|Dinner|Ужин
Ara yemək|Snack|Перекус
Alışı bərpa et|Restore purchase|Восстановить покупку
Premium-u aç (test)|Unlock Premium (test)|Открыть Premium (тест)
Birdəfəlik ödəniş.|One-time payment.|Разовый платёж.
Test rejimi: real ödəniş alınmır.|Test mode: no real charge.|Тестовый режим: деньги не списываются.
3, 4 və 5 günlük planlar|3, 4 and 5-day plans|Планы на 3, 4 и 5 дней
Alternativ hərəkətlər|Alternative exercises|Альтернативные упражнения
Gündəlik menyu|Daily menu|Меню на день
İşçi çəkilərin yadda saxlanması|Saved working weights|Сохранение рабочих весов
Sinə + triceps|Chest + triceps|Грудь + трицепс
Alternativ hərəkət|Alternative exercise|Альтернативное упражнение
Əsas hərəkət: |Default: |По умолчанию: 
İşçi çəki|Working weight|Рабочий вес
(hər əl)|(per hand)|(на руку)
Ətraflı bax|See details|Подробнее
0.5 kq addım|0.5 kg step|Шаг 0,5 кг
Çəkini azalt|Decrease weight|Уменьшить вес
Çəkini artır|Increase weight|Увеличить вес
tamamlandı|completed|выполнено
Sənin qeyd etdiyin çəki|Your saved weight|Ваш сохранённый вес
İlk setdə yüngül çəkidən başla|Start light on your first set|Начните с лёгкого веса на первом подходе
🔒 Çəkini yadda saxlamaq Premium-dadır|🔒 Saving weight is a Premium feature|🔒 Сохранение веса доступно в Premium
GÜC|STRENGTH|СИЛА
KARDİO|CARDIO|КАРДИО
BƏRPA|RECOVERY|ВОССТАНОВЛЕНИЕ
GÜC + KARDİO|STRENGTH + CARDIO|СИЛА + КАРДИО
Full body|Full body|Всё тело
FULL BODY|FULL BODY|ВСЁ ТЕЛО
ACTIVE|ACTIVE|АКТИВНОСТЬ
REST|REST|ОТДЫХ
GÜN|DAY|ДЕНЬ
dəq|min|мин
Günün hesabatı|Daily report|Отчёт за день
Qida|Food|Еда
Məşq planı|Workout plan|План тренировки
PDF kitabxanası yüklənmədi, internetini yoxla.|PDF library did not load, check your connection.|Библиотека PDF не загрузилась, проверьте соединение.
Həftədə|Workouts/week:|Тренировок в неделю:
məşq|workouts|тренировок
seçilmiş günlər|selected days|выбранные дни
Bazar ertəsi|Monday|Понедельник
Çərşənbə axşamı|Tuesday|Вторник
Çərşənbə|Wednesday|Среда
Cümə axşamı|Thursday|Четверг
Cümə|Friday|Пятница
Şənbə|Saturday|Суббота
Bazar|Sunday|Воскресенье
B.e|Mon|Пн
Ç.a|Tue|Вт
Ç|Wed|Ср
C.a|Thu|Чт
C|Fri|Пт
Ş|Sat|Сб
B|Sun|Вс
hərəkət|exercises|упражнений
blok|block|блок
Orta-yüksək|Medium-high|Средне-высокая
Aşağı-orta|Low-medium|Низко-средняя
Orta|Medium|Средняя
Aşağı|Low|Низкая
Sinə + triceps|Chest + triceps|Грудь + трицепс
Sinə və arxa qol əzələləri|Chest and triceps|Грудь и трицепс
Kürək + biceps|Back + biceps|Спина + бицепс
Kürək və ön qol əzələləri|Back and biceps|Спина и бицепс
Kardio + qarın|Cardio + abs|Кардио + пресс
Ürək-damar dözümlülüyü və core|Cardiovascular endurance and core|Сердечно-сосудистая выносливость и кор
Çiyin + trapez|Shoulders + traps|Плечи + трапеции
Ön, yan və arxa deltoidlər|Front, side and rear delts|Передние, боковые и задние дельты
Biceps + triceps|Biceps + triceps|Бицепс + трицепс
Ön və arxa qol əzələləri|Biceps and triceps|Бицепс и трицепс
Ayaq + baldır|Legs + calves|Ноги + икры
Quadriceps, hamstring, glute və baldır|Quads, hamstrings, glutes and calves|Квадрицепсы, бицепс бедра, ягодицы и икры
İstirahət + bərpa|Rest + recovery|Отдых + восстановление
Yüngül hərəkət və elastiklik|Light movement and mobility|Лёгкое движение и подвижность
Bütün bədən + yüngül kardio|Full body + light cardio|Всё тело + лёгкое кардио
Böyük əzələ qrupları və ümumi aktivlik|Major muscle groups and overall activity|Крупные группы мышц и общая активность
Aşağı təsirli dözümlülük məşqi|Low-impact endurance training|Низкоинтенсивная кардиотренировка
Bütün bədən + güc|Full body + strength|Всё тело + сила
Əsas əzələ qruplarına nəzarətli yük|Controlled load on major muscle groups|Контролируемая нагрузка на основные группы мышц
Aktiv bərpa|Active recovery|Активное восстановление
Bütün bədən + kardio|Full body + cardio|Всё тело + кардио
Güc və dözümlülüyün birləşməsi|Strength and endurance combined|Сочетание силы и выносливости
Uzun yeriş|Long walk|Длинная прогулка
Davamlı, aşağı təsirli kardio|Steady, low-impact cardio|Стабильное кардио низкой интенсивности
İstirahət|Rest|Отдых
Bərpa və yuxu|Recovery and sleep|Восстановление и сон
PUSH|PUSH|ЖИМ
PULL|PULL|ТЯГА
SHOULDERS|SHOULDERS|ПЛЕЧИ
ARMS|ARMS|РУКИ
LEGS|LEGS|НОГИ
RECOVERY|RECOVERY|ВОССТАНОВЛЕНИЕ
FULL BODY|FULL BODY|ВСЁ ТЕЛО
ACTIVE|ACTIVE|АКТИВНОСТЬ
REST|REST|ОТДЫХ
CARDIO|CARDIO|КАРДИО
Kürək + biceps|Back + biceps|Спина + бицепс
Kardio + qarın|Cardio + abs|Кардио + пресс
Çiyin + trapez|Shoulders + traps|Плечи + трапеции
Biceps + triceps|Biceps + triceps|Бицепс + трицепс
Ayaq + baldır|Legs + calves|Ноги + икры
Bağla|Close|Закрыть
Giriş|Log in|Вход
Qeydiyyat|Sign up|Регистрация
Şifrə (ən azı 6 simvol)|Password (min. 6 characters)|Пароль (мин. 6 символов)
Daxil ol|Log in|Войти
Hesab yarat|Create account|Создать аккаунт
Çıxış|Log out|Выйти
Dil|Language|Язык
Pulsuz həftə bitib. Davam etmək üçün Premium alın.|Your free week is over. Get Premium to continue.|Бесплатная неделя закончилась. Купите Premium.
E-poçt və ya şifrə səhvdir.|Wrong email or password.|Неверная почта или пароль.`.split("\n").map(r=>r.split("|"));
const dict=new Map(rows.map(r=>[r[0].toLocaleLowerCase("az"),lang==="en"?r[1]:lang==="ru"?r[2]:r[0]]));
function t(key){const v=dict.get(key.trim().toLocaleLowerCase("az"));return v===undefined?key:v;}
function tLabel(label){return label.split(" · ").map(p=>/^\d/.test(p)?p.replace(/GÜN/,t("GÜN")):t(p)).join(" · ");}
function tSummaryItem(s){const i=s.indexOf(" ");return i<0?s:s.slice(0,i+1)+s.slice(i+1).replace(/dəq\b/,t("dəq")).replace(/hərəkət\b/,t("hərəkət")).replace(/blok\b/,t("blok")).replace(/Orta-yüksək|Orta|Aşağı-orta|Aşağı/,m=>t(m));}
function isPremium(){return localStorage.getItem("vyron-premium-test")==="1";}
let toastTimer;
function trialOver(){let t=Number(localStorage.getItem("vyron-trial-start"));if(!t){t=Date.now();localStorage.setItem("vyron-trial-start",t);}return Date.now()-t>7*864e5;}
function workoutLocked(){return !isPremium()&&trialOver();}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2500);}
function weekKey(){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return d.toDateString();}
if(localStorage.getItem("vyron-week")!==weekKey()){localStorage.removeItem("fitai-checks-by-day");localStorage.setItem("vyron-week",weekKey());}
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
const weekNames=["Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə","Bazar"];
const weekShort=["B.e","Ç.a","Ç","C.a","C","Ş","B"];
function weeklyFrequency(){const n=Number(localStorage.getItem("vyron-weekly-frequency")||3);if(!isPremium())return 3;return [3,4,5].includes(n)?n:3;}
function chosenWeekdays(){const saved=JSON.parse(localStorage.getItem("vyron-training-weekdays")||"null");if(Array.isArray(saved)&&saved.length===weeklyFrequency())return saved;const defaults={3:[0,2,4],4:[0,1,3,5],5:[0,1,2,4,5]};return defaults[weeklyFrequency()]||defaults[3];}
function selectedWorkoutIndices(goal,count){if(goal==="fat"){return ({3:[0,2,4],4:[0,1,2,4],5:[0,1,2,4,5]})[count];}return ({3:[0,1,5],4:[0,1,3,5],5:[0,1,2,3,5]})[count];}
function currentWorkoutDays(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");const source=p?.goal==="fat"?fatWorkoutDays:workoutDays;if(p?.gender==="female"&&p.goal!=="fat")return ({3:[5,1,5],4:[5,0,5,1],5:[5,0,5,1,3]})[weeklyFrequency()].map(i=>source[i]);return selectedWorkoutIndices(p?.goal||"recomp",weeklyFrequency()).map(i=>source[i]);}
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
 const kg=Number(p.weight)*f*factor*(p.gender==="female"?0.65:1);
 const perHand=["Incline Dumbbell Press","Chest-Supported Row","Dumbbell Curl","Seated Shoulder Press","Dumbbell Shoulder Press","Dumbbell Lateral Raise","Dumbbell Shrug","Hammer Curl","Dumbbell Romanian Deadlift","Step-up"].includes(name);
 const step=kg<5?0.5:2.5;
 const value=Math.max(1,Math.round(kg/step)*step);
 return `İlkin təxmin: ${value} kg${perHand?" / əl":""}`;
}

const exerciseAlternatives={
 "Bench Press":["Chest Press Machine","Push-up (uyğun variant)","Dumbbell Bench Press"],
 "Incline Dumbbell Press":["Incline Chest Press Machine","Incline Push-up","Cable Incline Press"],
 "Chest Press Machine":["Bench Press","Push-up (uyğun variant)","Dumbbell Bench Press"],
 "Cable Fly":["Pec Deck Machine","Dumbbell Fly","Push-up (uyğun variant)"],
 "Triceps Pushdown":["Overhead Triceps Extension","Close-Grip Push-up","Cable Triceps Extension"],
 "Lat Pulldown":["Assisted Pull-up","Resistance Band Pulldown","Straight-Arm Pulldown"],
 "Seated Cable Row":["Chest-Supported Row","One-Arm Dumbbell Row","Resistance Band Row"],
 "Chest-Supported Row":["Seated Cable Row","One-Arm Dumbbell Row","Machine Row"],
 "Face Pull":["Reverse Pec Deck","Band Face Pull","Rear Delt Cable Fly"],
 "Dumbbell Curl":["EZ-Bar Curl","Cable Curl","Hammer Curl"],
 "Seated Shoulder Press":["Dumbbell Shoulder Press","Machine Shoulder Press","Landmine Press"],
 "Dumbbell Shoulder Press":["Seated Shoulder Press","Machine Shoulder Press","Landmine Press"],
 "Dumbbell Lateral Raise":["Cable Lateral Raise","Machine Lateral Raise","Lean-Away Lateral Raise"],
 "Reverse Pec Deck":["Face Pull","Rear Delt Cable Fly","Band Pull-Apart"],
 "Dumbbell Shrug":["Barbell Shrug","Machine Shrug","Cable Shrug"],
 "EZ-Bar Curl":["Dumbbell Curl","Cable Curl","Hammer Curl"],
 "Hammer Curl":["Dumbbell Curl","Rope Hammer Curl","Cross-Body Hammer Curl"],
 "Cable Triceps Extension":["Triceps Pushdown","Overhead Triceps Extension","Close-Grip Push-up"],
 "Overhead Triceps Extension":["Cable Triceps Extension","Triceps Pushdown","Dumbbell Overhead Extension"],
 "Leg Press":["Goblet Squat","Step-up","Bodyweight Squat"],
 "Goblet Squat":["Leg Press","Bodyweight Squat","Box Squat"],
 "Romanian Deadlift":["Dumbbell Romanian Deadlift","Hip Thrust","Cable Pull-Through"],
 "Dumbbell Romanian Deadlift":["Romanian Deadlift","Hip Thrust","Cable Pull-Through"],
 "Leg Curl":["Stability Ball Leg Curl","Slider Leg Curl","Nordic Curl (assisted)"],
 "Standing Calf Raise":["Seated Calf Raise","Leg Press Calf Raise","Single-Leg Calf Raise"],
 "Step-up":["Reverse Lunge","Split Squat","Leg Press"]
};
function alternativesFor(name){
 const list=exerciseAlternatives[name]||[];
 return [...new Set([name,...list])];
}
function renderSportRecommendations(){
 const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");
 const goal=p?.goal||"recomp";
 const content=goal==="fat"?[
  ["Sürətli gəzinti","30–45 dəq · həftədə 4–6 gün","Oynaqlara nisbətən az yük; başlanğıc üçün rahat seçim."],
  ["Velosiped","25–40 dəq · həftədə 2–4 gün","Aşağı zərbəli kardio, tempini rahat idarə et."],
  ["Üzgüçülük","20–40 dəq · həftədə 2–3 gün","Bütün bədəni işlədən, oynaqlara yumşaq aktivlik."],
  ["Rəqs / aerobika","20–40 dəq · həftədə 2–3 gün","Davamlılığı artıran və monoton olmayan seçim."],
  ["Elliptik trenajor","20–30 dəq · həftədə 2–3 gün","Qaçışdan daha az zərbə ilə kardio."]
 ]:[
  ["Üzgüçülük","20–40 dəq · həftədə 2 gün","Ümumi dözümlülük və aktiv bərpa."],
  ["Velosiped","25–40 dəq · həftədə 2–3 gün","Ayaqları işlət, tempi orta saxla."],
  ["Pilates","30–45 dəq · həftədə 1–2 gün","Gövdə nəzarəti, hərəkətlilik və balans."],
  ["Yoga / mobilite","20–40 dəq · həftədə 1–2 gün","Elastiklik və bərpaya kömək edir."],
  ["Badminton / tennis","30–60 dəq · həftədə 1–2 gün","Əyləncəli, fasiləli kardio və koordinasiya."]
 ];
 $("#sportGoalIntro").textContent=goal==="fat"?"Arıqlama məqsədində kalori sərfiyyatını artıran, davam etdirə biləcəyin aktivlikləri seç.":"Çəkini stabil saxlamaq üçün güc məşqini gündəlik hərəkət və zövq aldığın idmanla birləşdir.";
 $("#sportRecommendationList").innerHTML=content.map(x=>`<article class="sport-card"><b>${x[0]}</b><strong>${x[1]}</strong><p>${x[2]}</p></article>`).join("");
}
renderSportRecommendations();

function renderExercises(){
 const days=currentWorkoutDays();selectedWorkoutDay=Math.min(selectedWorkoutDay,days.length-1);const day=days[selectedWorkoutDay];
 const strip=$("#weekStrip"),weekdays=chosenWeekdays();
 if(strip){strip.innerHTML=days.map((d,i)=>`<button class="day-chip ${i===selectedWorkoutDay?"active":""}" data-day="${i}"><b>${weekShort[weekdays[i]]}</b><small>${t(d.title)}</small></button>`).join("");}
 const summaryText=$("#weeklyPlanSummary");if(summaryText)summaryText.textContent=`${t("Həftədə")} ${days.length} ${t("məşq")} · ${t("seçilmiş günlər")}: `+weekdays.map(i=>t(weekShort[i])).join(", ");
 $("#workoutDayLabel").textContent=tLabel(day.label);$("#workoutDayTitle").textContent=t(day.title);$("#workoutDayDesc").textContent=t(day.desc);$("#workoutDayType").textContent=t(day.type);
 $("#workoutSummary").innerHTML=day.summary.map(x=>`<span>${tSummaryItem(x)}</span>`).join("");
 const list=$("#exerciseList");list.innerHTML="";const done=checked[selectedWorkoutDay]||[];
 day.items.forEach((e,i)=>{const row=document.createElement("div");row.className="exercise";const exerciseName=isPremium()?(JSON.parse(localStorage.getItem("vyron-exercise-alternatives")||"{}")[e[0]]||e[0]):e[0];const estimate=suggestedWorkingLoad(exerciseName);const saved=personalLoads[exerciseName];const initial=saved!==undefined?saved:(estimate?Number((estimate.match(/[0-9]+(?:[.,][0-9]+)?/)||[])[0]?.replace(",",".")):"");const perHand=["Incline Dumbbell Press","Chest-Supported Row","Dumbbell Curl","Seated Shoulder Press","Dumbbell Shoulder Press","Dumbbell Lateral Raise","Dumbbell Shrug","Hammer Curl","Dumbbell Romanian Deadlift","Step-up"].includes(exerciseName);row.innerHTML=`<div class="num">${String(i+1).padStart(2,"0")}</div><div class="exercise-main"><button type="button" class="exercise-info"><b>${exerciseName} <span class="detail-hint">ⓘ</span></b><small>${e[2]} · ${e[1]} · Ətraflı bax</small></button><label class="alternative-entry">Alternativ hərəkət<select class="exercise-alternative">${alternativesFor(e[0]).map(n=>`<option value="${n}" ${n===exerciseName?"selected":""}>${n===e[0]? "Əsas hərəkət: ":""}${n}</option>`).join("")}</select></label><div class="load-entry"><span>${t("İşçi çəki")}${perHand?" "+t("(hər əl)"):""} · kg</span><label class="load-row"><input class="personal-load-input" type="number" min="0" max="500" step="0.5" inputmode="decimal" placeholder="${estimate?estimate.replace("İlkin təxmin: ","").replace(" kg / əl","").replace(" kg",""):"kg"}" value="${initial}"></label></div><div class="load-adjust"><button type="button" class="load-down" aria-label="Çəkini azalt">−</button><button type="button" class="load-up" aria-label="Çəkini artır">+</button><small>0.5 kq addım</small></div><small class="load-hint">${saved!==undefined?"Sənin qeyd etdiyin çəki":(estimate||"İlk setdə yüngül çəkidən başla")}</small></div><input type="checkbox" ${done.includes(i)?"checked":""} aria-label="${exerciseName} tamamlandı">`;row.querySelector(".exercise-info").addEventListener("click",()=>openExerciseGuide(exerciseName,e[2]));
 row.querySelector(".exercise-alternative").addEventListener("change",ev=>{if(!isPremium()){ev.target.value=e[0];openPremium();return;}const chosen=JSON.parse(localStorage.getItem("vyron-exercise-alternatives")||"{}");if(ev.target.value===e[0])delete chosen[e[0]];else chosen[e[0]]=ev.target.value;localStorage.setItem("vyron-exercise-alternatives",JSON.stringify(chosen));renderExercises();});row.querySelector(".personal-load-input").addEventListener("change",ev=>{const v=ev.target.value.trim();if(v==="")delete personalLoads[exerciseName];else personalLoads[exerciseName]=Number(v);localStorage.setItem("vyron-personal-loads",JSON.stringify(personalLoads));const hint=row.querySelector(".load-hint");hint.textContent=v===""?(estimate||"İlk setdə yüngül çəkidən başla"):"Sənin qeyd etdiyin çəki yadda saxlanıldı";});
 const loadInput=row.querySelector(".personal-load-input");
 const saveLoad=()=>{const val=loadInput.value.trim();if(val==="")delete personalLoads[exerciseName];else personalLoads[exerciseName]=Math.max(0,Number(val));localStorage.setItem("vyron-personal-loads",JSON.stringify(personalLoads));row.querySelector(".load-hint").textContent=val===""?(estimate||"İlk setdə yüngül çəkidən başla"):"Fərdi işçi çəki yadda saxlanıldı ✓";};
 row.querySelector(".load-down").addEventListener("click",()=>{loadInput.value=Math.max(0,(Number(loadInput.value)||0)-0.5).toFixed(1);saveLoad();});
 row.querySelector(".load-up").addEventListener("click",()=>{loadInput.value=((Number(loadInput.value)||0)+0.5).toFixed(1);saveLoad();});
row.querySelector('input[type="checkbox"]').addEventListener("change",ev=>{const current=checked[selectedWorkoutDay]||[];checked[selectedWorkoutDay]=ev.target.checked?[...current,i]:current.filter(x=>x!==i);localStorage.setItem("fitai-checks-by-day",JSON.stringify(checked));updateProgress();updateHomeDashboard()});if(!isPremium()){row.querySelectorAll(".personal-load-input,.load-down,.load-up").forEach(x=>x.disabled=true);row.querySelector(".load-hint").textContent=t("🔒 Çəkini yadda saxlamaq Premium-dadır")+(estimate?" · "+estimate:"");}list.append(row)});
 const note=$("#cardioNote");if(day.note){note.hidden=false;note.textContent=day.note}else{note.hidden=true;note.textContent=""}updateProgress();
 if(workoutLocked())list.innerHTML='<p class="muted">Pulsuz həftə bitib. Davam etmək üçün Premium alın.</p><button type="button" class="primary full" data-premium>Premium · $1.99</button>';
}
$("#weekStrip")?.addEventListener("click",e=>{const b=e.target.closest("[data-day]");if(!b)return;selectedWorkoutDay=Number(b.dataset.day);renderExercises();});
renderExercises();
function renderWeekdayPicker(){
 const host=$("#weekdayPicker");if(!host)return;
 const count=weeklyFrequency(),selected=chosenWeekdays();
 $("#weeklyFrequency").value=String(count);
 host.innerHTML=weekNames.map((name,i)=>`<label class="weekday-option"><input type="checkbox" value="${i}" ${selected.includes(i)?"checked":""}><span><b>${t(weekShort[i])}</b><small>${t(name)}</small></span></label>`).join("");
}
renderWeekdayPicker();
$("#weeklyFrequency")?.addEventListener("change",()=>{
 const count=Number($("#weeklyFrequency").value),defaults={3:[0,2,4],4:[0,1,3,5],5:[0,1,2,4,5]};
 if(count>3&&!isPremium()){$("#weeklyFrequency").value="3";openPremium();return;}
 localStorage.setItem("vyron-weekly-frequency",String(count));
 localStorage.setItem("vyron-training-weekdays",JSON.stringify(defaults[count]));
 renderWeekdayPicker();selectedWorkoutDay=0;renderExercises();updateHomeDashboard();
});
$("#weekdayPicker")?.addEventListener("change",e=>{
 const boxes=[...$("#weekdayPicker").querySelectorAll('input[type="checkbox"]')],checkedDays=boxes.filter(x=>x.checked);
 if(checkedDays.length>weeklyFrequency()){e.target.checked=false;toast(`Həftədə yalnız ${weeklyFrequency()} gün seçə bilərsən.`);return;}
});
$("#saveWeeklyPlan")?.addEventListener("click",()=>{
 const selected=[...$("#weekdayPicker").querySelectorAll('input:checked')].map(x=>Number(x.value));
 if(selected.length!==weeklyFrequency()){toast(`Dəqiq ${weeklyFrequency()} gün seçilməlidir.`);return;}
 localStorage.setItem("vyron-training-weekdays",JSON.stringify(selected));
 selectedWorkoutDay=0;renderExercises();updateHomeDashboard();toast("Həftəlik məşq qrafiki yadda saxlanıldı.");
});
function showTab(id){$$(".screen").forEach(s=>s.classList.toggle("active",s.id===id));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
let waterMl=Number(localStorage.getItem("fitai-water-ml")||0);
function updateWater(){if(localStorage.getItem("vyron-water-date")!==localDateKey()){waterMl=0;localStorage.setItem("vyron-water-date",localDateKey());}const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");const kg=Number(p?.weight||75);const goal=Math.round(kg*33);const pct=Math.min(100,Math.round(waterMl/goal*100));const litres=(waterMl/1000).toFixed(2);const target=(goal/1000).toFixed(1);
 const count=$("#waterCount");if(count)count.textContent=`${litres} / ${target} L`;
 const l=$("#waterLitres");if(l)l.textContent=`${litres} L`;const gt=$("#waterGoalText");if(gt)gt.textContent=`/ ${target} L hədəf`;
 const pc=$("#waterPercent");if(pc)pc.textContent=`${pct}%`;const bar=$("#waterProgressBar");if(bar)bar.style.width=pct+"%";const gauge=$(".water-gauge");if(gauge)gauge.style.background=`conic-gradient(var(--lime) ${pct*3.6}deg,#304235 0deg)`;
 const rem=$("#waterRemaining");if(rem)rem.textContent=waterMl>=goal?"Gündəlik hədəfə çatdın!":`Hədəfə ${Math.max(0,goal-waterMl)} ml qalıb`;
 localStorage.setItem("fitai-water-ml",String(waterMl));
}
$$("[data-water]").forEach(b=>b.addEventListener("click",()=>{waterMl=Math.min(6000,waterMl+Number(b.dataset.water));updateWater();}));
$("#resetWater")?.addEventListener("click",()=>{waterMl=0;updateWater();});
$("#waterPlus")?.addEventListener("click",()=>{waterMl+=250;updateWater()});$("#waterMinus")?.addEventListener("click",()=>{waterMl=Math.max(0,waterMl-250);updateWater()});
function profileFromForm(){return {name:$("#name").value.trim(),surname:$("#surname").value.trim(),email:$("#email").value.trim(),phone:$("#phone").value.trim(),age:$("#age").value,height:$("#height").value,weight:$("#weight").value,gender:$("#gender").value,activity:$("#activity").value,goal:$("#goal").value,trainingExperience:$("#trainingExperience").value};}
function saveProfile(p){localStorage.setItem("fitai-profile",JSON.stringify(p));$("#homeWeight").textContent=p.weight+" kg";updateGreeting(p);updatePersonalTargets();renderExercises();renderSportRecommendations();updateWater();updateFoodLogUI();updateHomeDashboard();}
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();saveProfile(profileFromForm());toast("Profil və işçi çəkilər yeniləndi ✓");showTab("home")});
function updateGreeting(p=getProfile()){const el=$("#homeGreeting");if(el)el.textContent=p?.name?`Sağlam qal, ${p.name}! 👋`:"Sağlam qal, güclü ol! 👋";}
function loadProfile(){const p=JSON.parse(localStorage.getItem("fitai-profile")||"null");if(p){Object.entries(p).forEach(([k,v])=>{const el=$("#"+k);if(el)el.value=v});$("#homeWeight").textContent=p.weight+" kg";}updateGreeting(p);}
const d=new Date();$("#today").textContent=d.toLocaleDateString("az-AZ",{day:"numeric",month:"long",year:"numeric"}).toUpperCase();renderExercises();renderWeekdayPicker();loadProfile();updatePersonalTargets();updateWater();updateFoodLogUI();updateHomeDashboard();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

// Qida gündəliyi yalnız əl ilə daxil edilən qida məlumatları ilə işləyir.
function getProfile(){return JSON.parse(localStorage.getItem("fitai-profile")||"null");}
function calculateTargets(p){
 const age=Number(p.age),height=Number(p.height),weight=Number(p.weight),factor=Number(p.activity||1.375);
 if(!age||!height||!weight)return null;
 const bmr=10*weight+6.25*height-5*age+(p.gender==="female"?-161:5);
 const tdee=bmr*factor;
 let calories=tdee;
 const noDeficit=age<18||weight/((height/100)**2)<18.5;
 if(p.goal==="fat"&&!noDeficit)calories=Math.max(p.gender==="female"?1200:1500,tdee-350);
 if(p.goal==="muscle")calories=tdee+200;
 const protein=Math.round(weight*(p.goal==="fat"?1.8:1.7));
 const fat=Math.round(weight*0.8);
 const carbs=Math.max(0,Math.round((calories-protein*4-fat*9)/4));
 const water=Math.round(weight*33);
 return {bmr:Math.round(bmr),tdee:Math.round(tdee),calories:Math.round(calories),protein,fat,carbs,water,noDeficit};
}

function localDateKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function todayFoodKey(){return "vyron-food-log-"+localDateKey();}
function readTodayFood(){return JSON.parse(localStorage.getItem(todayFoodKey())||"[]");}
function updateFoodLogUI(){
 const entries=readTodayFood(),totals=entries.reduce((a,x)=>({cal:a.cal+x.cal,protein:a.protein+x.protein,carbs:a.carbs+x.carbs,fat:a.fat+x.fat}),{cal:0,protein:0,carbs:0,fat:0});
 const p=getProfile(),t=p?calculateTargets(p):null;
 const date=$("#foodLogDate");if(date)date.textContent=new Date().toLocaleDateString("az-AZ",{day:"2-digit",month:"short"});
 const target=$("#foodLogTotals");if(target)target.innerHTML=`<div><b>${totals.cal}</b><small>kcal qəbul</small></div><div><b>${totals.protein} g</b><small>Protein</small></div><div><b>${totals.carbs} g</b><small>Karbohidrat</small></div><div><b>${totals.fat} g</b><small>Yağ</small></div>`;
 const list=$("#foodLogList");if(list)list.innerHTML=entries.length?entries.map((x,i)=>`<article class="food-log-item"><div><b>${x.type}</b><small>${x.time}</small><small>${x.cal} kcal · P ${x.protein} g · K ${x.carbs} g · Y ${x.fat} g</small></div><button type="button" data-remove-meal="${i}" aria-label="Qidanı sil">×</button></article>`).join(""):'<p class="muted">Bu gün üçün qida qeydi yoxdur. İlk yeməyini əlavə et.</p>';
 if(t){
  $("#homeCalories").innerHTML=`${totals.cal} <small>/ ${t.calories.toLocaleString("az-AZ")} kcal</small>`;
  $("#homeProtein").innerHTML=`${totals.protein} <small>/ ${t.protein} g</small>`;
  $("#homeCalorieBar").style.width=Math.min(100,totals.cal/t.calories*100)+"%";
  $("#homeProteinBar").style.width=Math.min(100,totals.protein/t.protein*100)+"%";
  $("#proteinTrack").style.width=Math.min(100,totals.protein/t.protein*100)+"%";
  $("#carbTrack").style.width=Math.min(100,totals.carbs/t.carbs*100)+"%";
  $("#fatTrack").style.width=Math.min(100,totals.fat/t.fat*100)+"%";
 }
}
function calculateMealCalories(){
 const protein=Number($("#mealProtein")?.value||0),carbs=Number($("#mealCarbs")?.value||0),fat=Number($("#mealFat")?.value||0);
 const valid=[protein,carbs,fat].every(v=>Number.isFinite(v)&&v>=0);
 const calories=valid?Math.round(protein*4+carbs*4+fat*9):0;
 const preview=$("#mealCaloriesPreview");if(preview)preview.textContent=`${calories} kcal`;
 return calories;
}
["mealProtein","mealCarbs","mealFat"].forEach(id=>$("#"+id)?.addEventListener("input",calculateMealCalories));
$("#addMeal")?.addEventListener("click",()=>{
 const protein=Number($("#mealProtein").value),carbs=Number($("#mealCarbs").value),fat=Number($("#mealFat").value),cal=calculateMealCalories();
 if([protein,carbs,fat].some(v=>!Number.isFinite(v)||v<0)||!(protein+carbs+fat>0)){toast("Protein, karbohidrat və yağ göstəricilərini düzgün daxil et.");return;}
 const entries=readTodayFood();entries.push({name:$("#mealType").value,type:$("#mealType").value,cal,protein:Math.round(protein),carbs:Math.round(carbs),fat:Math.round(fat),time:new Date().toLocaleTimeString("az-AZ",{hour:"2-digit",minute:"2-digit"})});
 localStorage.setItem(todayFoodKey(),JSON.stringify(entries));
 ["mealProtein","mealCarbs","mealFat"].forEach(id=>$("#"+id).value="");calculateMealCalories();
 updateFoodLogUI();toast("Qida gündəliyə əlavə edildi.");
});
$("#foodLogList")?.addEventListener("click",e=>{
 const b=e.target.closest("[data-remove-meal]");if(!b)return;
 const entries=readTodayFood();entries.splice(Number(b.dataset.removeMeal),1);localStorage.setItem(todayFoodKey(),JSON.stringify(entries));updateFoodLogUI();
});
$("#clearFoodLog")?.addEventListener("click",()=>{localStorage.removeItem(todayFoodKey());updateFoodLogUI();toast("Bugünkü qida qeydləri silindi.");});
$("#downloadPdfBtn")?.addEventListener("click",()=>{
 if(!window.jspdf){toast(t("PDF kitabxanası yüklənmədi, internetini yoxla."));return;}
 const {jsPDF}=window.jspdf,doc=new jsPDF(),p=getProfile(),foods=readTodayFood();
 const day=currentWorkoutDays()[selectedWorkoutDay],done=(checked[selectedWorkoutDay]||[]).length,total=day.items.length;
 const goal=Math.round(Number(p?.weight||75)*33);
 let y=18;const line=(txt,size=11,bold=false,gap=7)=>{doc.setFontSize(size);doc.setFont(undefined,bold?"bold":"normal");doc.text(String(txt),14,y);y+=gap;};
 line(`VYRON — ${t("Günün hesabatı")||"Daily report"}`,16,true,10);
 line((()=>{const dd=new Date(),mm={'az': ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'], 'en': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], 'ru': ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']};return dd.getDate()+" "+mm[lang][dd.getMonth()]+" "+dd.getFullYear();})(),10,false,10);
 line(t("Su qəbulu")+`: ${(waterMl/1000).toFixed(2)} / ${(goal/1000).toFixed(1)} L`,12,true,8);
 line(t("Qida")+":",12,true,7);
 if(!foods.length)line("— "+(lang==="en"?"No meals logged":lang==="ru"?"Нет записей":"Qeyd yoxdur"),10,false,7);
 foods.forEach(f=>{line(`${f.type} (${f.time}) — ${f.cal} kcal · P${f.protein} K${f.carbs} Y${f.fat}`,10,false,6);});
 const totals=foods.reduce((a,f)=>({cal:a.cal+Number(f.cal||0),p:a.p+Number(f.protein||0),c:a.c+Number(f.carbs||0),fat:a.fat+Number(f.fat||0)}),{cal:0,p:0,c:0,fat:0});
 y+=2;line((lang==="en"?"Total":lang==="ru"?"Итого":"Cəmi")+`: ${totals.cal} kcal · P${totals.p} K${totals.c} Y${totals.fat}`,10,true,10);
 line(t("Məşq planı")+`: ${t(day.title)} (${done}/${total} ${t("tamamlandı")})`,12,true,7);
 day.items.forEach((e,i)=>{const nm=isPremium()?(JSON.parse(localStorage.getItem("vyron-exercise-alternatives")||"{}")[e[0]]||e[0]):e[0];const ld=personalLoads[nm];line(`${checked[selectedWorkoutDay]?.includes(i)?"✓":"○"} ${nm} — ${e[1]}${ld?` · ${ld} kg`:""}`,10,false,6);});
 doc.save(`vyron-${localDateKey()}.pdf`);
});
function updateHomeDashboard(){
 const p=getProfile(),days=currentWorkoutDays(),weekdays=chosenWeekdays(),today=(new Date().getDay()+6)%7,idx=weekdays.indexOf(today);
 const plan=idx>=0?days[idx]:null;
 $("#planTitle").textContent=plan?plan.title:"İstirahət və bərpa";
 $("#homePlanDesc").textContent=plan?plan.desc:"Bu gün planlı məşq yoxdur. Yüngül gəzinti və bərpa kifayətdir.";
 $("#homePlanDuration").textContent=plan?(plan.summary[0]||"—").replace("⏱ ",""):"İstəyə bağlı";
 $("#homePlanExercises").textContent=plan?plan.items.length:"0";
 $("#homePlanType").textContent=plan?plan.type:"BƏRPA";
 const freq=weeklyFrequency(),finished=days.filter((d,i)=>Array.isArray(checked[i])&&checked[i].length>=d.items.length).length;
 $("#homeWorkoutProgress").textContent=`${Math.min(freq,finished)} / ${freq} məşq`;
 $("#homeWorkoutBar").style.width=Math.min(100,finished/freq*100)+"%";
 $("#homeWorkoutHint").textContent=finished>=freq?"Həftəlik məşq hədəfin tamamlanıb.":"Davam et, istirahət günlərini də qrafikdə saxla.";
 const logs=JSON.parse(localStorage.getItem("vyron-weight-logs")||"[]");
 if(logs.length)$("#homeWeight").textContent=logs[logs.length-1].kg.toFixed(1)+" kg";
 else if(p)$("#homeWeight").textContent=p.weight+" kg";
}

function renderMenu(goal){
 const pr=getProfile();if(goal==="fat"&&pr&&calculateTargets(pr)?.noDeficit)goal="recomp";
 if(!isPremium()){$("#dailyMenu").innerHTML='<p class="muted">🔒 Gündəlik menyu Premium-dadır.</p><button type="button" class="secondary full" data-premium>Premium-a bax</button>';return;}
 const menus={
 fat:[["Səhər yeməyi","Yumurta, yulaf, qatıq və giləmeyvə","350–450 kcal"],["Ara yemək","Kəsmik və bir porsiya meyvə","150–220 kcal"],["Nahar","Toyuq filesi, qarabaşaq və böyük salat","450–550 kcal"],["Ara yemək","Kefir və badam","150–200 kcal"],["Şam yeməyi","Balıq, tərəvəz və az porsiya kartof","400–500 kcal"]],
 muscle:[["Səhər yeməyi","Yulaf, süd, yumurta və banan","550–650 kcal"],["Ara yemək","Qatıq, qoz və meyvə","250–300 kcal"],["Nahar","Toyuq və ya mal əti, düyü və tərəvəz","650–750 kcal"],["Məşqdən sonra","Kəsmik və banan","250–350 kcal"],["Şam yeməyi","Balıq, kartof və salat","550–650 kcal"]],
 recomp:[["Səhər yeməyi","Yumurta, tam taxıllı çörək və tərəvəz","400–500 kcal"],["Ara yemək","Qatıq və meyvə","150–220 kcal"],["Nahar","Toyuq, düyü və tərəvəz","500–600 kcal"],["Ara yemək","Kəsmik və bir ovuc qoz","200–250 kcal"],["Şam yeməyi","Balıq və ya paxlalı, salat və kartof","450–550 kcal"]]
 };
 $("#dailyMenu").innerHTML=menus[goal].map(x=>`<div class="meal"><div><b>${x[0]}</b><small>${x[1]}</small><small class="meal-note">Zülal + lif + uyğun porsiya balansına diqqət et.</small></div><strong>${x[2]}</strong></div>`).join("");
}
function updatePersonalTargets(){
 const p=getProfile();if(!p)return;const t=calculateTargets(p);if(!t)return;
 const goalNames={fat:"Arıqlama planı",muscle:"Əzələ artırma planı",recomp:"Bədən kompozisiyası planı"};
 $("#nutritionGoalText").textContent=goalNames[p.goal]+" · profil göstəricilərinə əsasən";
 $("#dailyCalorieTarget").textContent=t.calories.toLocaleString("az-AZ");$("#bmrValue").textContent=t.bmr.toLocaleString("az-AZ")+" kcal";$("#tdeeValue").textContent=t.tdee.toLocaleString("az-AZ")+" kcal";
 $("#proteinTarget").textContent=t.protein+" g";$("#carbTarget").textContent=t.carbs+" g";$("#fatTarget").textContent=t.fat+" g";
 $("#calorieAdvice").textContent=p.goal==="fat"?"TDEE-dən təxminən 350 kcal aşağı, mülayim kəsir.":p.goal==="muscle"?"TDEE üzərinə təxminən 200 kcal əlavə olunub.":"Təxmini saxlayıcı kalori; nəticəyə görə tənzimlə.";
 const goalTip=$("#nutritionGoalTip");if(goalTip)goalTip.textContent=p.goal==="fat"?"Arıqlama: mülayim kalori kəsiri, hər yeməkdə zülal, tərəvəz və lifli karbohidrat seç. Sürətli çəki itkisini hədəfləmə.":p.goal==="muscle"?"Əzələ artırma: kifayət qədər enerji və zülal qəbul et, məşq günlərində karbohidratı kəsmə, bərpaya vaxt ayır.":"Stabil forma: çəkini və enerji səviyyəni izləyərək kalorini tənzimlə, balanslı porsiyalar və davamlı aktivlik saxla.";
 $("#menuGoalBadge").textContent=goalNames[p.goal].toUpperCase();
 if(p.goal==="fat"&&t.noDeficit){$("#calorieAdvice").textContent="Yaşın və ya çəkin səbəbindən kalori kəsiri tətbiq edilmir. Həkim və ya dietoloqla məsləhətləş.";$("#nutritionGoalTip").textContent="Arıqlama planı sənə tövsiyə olunmur. Mütəxəssislə danış.";}
 renderMenu(p.goal);updateWater();updateFoodLogUI();updateHomeDashboard();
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

// Editable daily routine and weigh-in history (saved locally on this device).
let weightLogs=JSON.parse(localStorage.getItem("vyron-weight-logs")||"[]");
function renderWeightLogs(){
 const chart=$("#weightChart"),history=$("#weightHistory");if(!chart||!history)return;
 if(!weightLogs.length){chart.innerHTML='<p class="muted">Hələ ölçüm əlavə edilməyib. İlk qeydi daxil et.</p>';history.innerHTML="";return;}
 const vals=weightLogs.slice(-10),min=Math.min(...vals.map(x=>x.kg))-1,max=Math.max(...vals.map(x=>x.kg))+1,range=Math.max(1,max-min);
 const pts=vals.map((x,i)=>`${20+(i*(260/Math.max(1,vals.length-1)))},${100-((x.kg-min)/range)*75}`).join(" ");
 chart.innerHTML=`<svg viewBox="0 0 300 130" role="img" aria-label="Çəki dəyişiklikləri qrafiki"><polyline points="${pts}" fill="none" stroke="#B6F36B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${vals.map((x,i)=>{const a=20+(i*(260/Math.max(1,vals.length-1))),b=100-((x.kg-min)/range)*75;return `<circle cx="${a}" cy="${b}" r="4" fill="#B6F36B"/><text x="${a}" y="119" text-anchor="middle" fill="#9BA99D" font-size="8">${x.time.slice(0,3)}</text>`}).join("")}<text x="4" y="12" fill="#DCE8D9" font-size="9">${max.toFixed(1)} kq</text><text x="4" y="98" fill="#DCE8D9" font-size="9">${min.toFixed(1)} kq</text></svg>`;
 history.innerHTML=weightLogs.slice(-5).reverse().map(x=>`<div class="weight-history-item"><span>${x.date} · ${x.time}</span><b>${x.kg.toFixed(1)} kq</b></div>`).join("");
}
renderWeightLogs();
$("#addWeightLog")?.addEventListener("click",()=>{const kg=Number($("#weightLogValue").value);if(!kg||kg<30||kg>300){$("#weightLogValue").focus();return;}weightLogs.push({kg,time:$("#weightLogTime").value,date:new Date().toLocaleDateString("az-AZ")});weightLogs=weightLogs.slice(-60);localStorage.setItem("vyron-weight-logs",JSON.stringify(weightLogs));$("#weightLogValue").value="";renderWeightLogs();});


function guideSvg(type,name=""){
 const poses={press:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L43 8 M58 38 L76 11 M58 54 L47 78 M58 54 L72 78",eq:'<path d="M30 8 H86 M30 4 V12 M86 4 V12"/>',label:"İTƏLƏ"},pull:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L43 42 M58 38 L76 42 M58 54 L47 78 M58 54 L72 78",eq:'<path d="M58 2 V13 M42 13 H74 M58 13 V25"/>',label:"ÇƏK"},squat:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 49 L58 31 L43 22 M58 38 L76 25 M58 49 L39 67 L31 67 M58 49 L76 67 L84 67",eq:'<path d="M28 81 H88"/>',label:"ÇÖMBƏL"},hinge:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 39 L78 28 L92 25 M72 34 L84 43 M58 39 L47 78 M58 39 L72 78",eq:'<path d="M85 42 V68 M78 42 H92"/>',label:"OMBANI ARXAYA"},curl:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L43 22 M58 38 L72 10 M58 54 L47 78 M58 54 L72 78",eq:'<path d="M72 10 L79 10"/>',label:"BÜK"},raise:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L28 30 M58 31 L88 30 M58 54 L47 78 M58 54 L72 78",eq:'<path d="M24 25 L24 35 M92 25 L92 35"/>',label:"QALDIR"},fly:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L25 18 M58 31 L91 18 M58 54 L47 78 M58 54 L72 78",eq:'<path d="M22 15 L28 21 M94 15 L88 21"/>',label:"AÇ"},row:{a:"M58 42 L72 25 L43 22 M62 37 L78 45 M58 42 L47 78 M58 42 L72 78",b:"M58 42 L72 25 L43 22 M62 37 L67 22 M58 42 L47 78 M58 42 L72 78",eq:'<path d="M77 22 L92 22"/>',label:"KÜRƏYƏ ÇƏK"},pushdown:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L43 22 M58 38 L76 57 M58 54 L47 78 M58 54 L72 78",eq:'<path d="M76 2 V17 M72 17 H80"/>',label:"AŞAĞI İTƏLƏ"},legs:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L43 69 M58 54 L78 69",eq:'<path d="M18 82 H100"/>',label:"AYAQLARI İŞLƏT"},core:{a:"M30 52 L58 42 L86 52 M42 52 L42 70 M74 52 L74 70",b:"M30 52 L58 42 L86 52 M42 52 L34 68 M74 52 L82 68",eq:'<path d="M18 76 H98"/>',label:"CORE STABİLLİYİ"},cardio:{a:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L47 78 M58 54 L72 78",b:"M58 54 L58 31 L43 22 M58 38 L76 25 M58 54 L35 70 M58 54 L82 70",eq:'<path d="M16 82 H100"/>',label:"RİTMİ QORU"}};
 const p=poses[type]||poses.press; const safe=(name||"Hərəkət").replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 return `<svg viewBox="0 0 320 150" role="img" aria-label="${safe} hərəkətinin iki mərhələli sxemi"><defs><marker id="arr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#B6F36B"/></marker></defs><g fill="none" stroke="#B6F36B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="${p.a}" transform="translate(28 18)"/><path d="${p.b}" transform="translate(174 18)"/><circle cx="86" cy="27" r="7"/><circle cx="232" cy="27" r="7"/><path d="${p.eq}" transform="translate(28 18)"/><path d="${p.eq}" transform="translate(174 18)"/><path d="M132 72 H177" stroke-width="2.5" marker-end="url(#arr)"/></g><g fill="#DCE8D9" font-size="10" font-family="Arial,sans-serif" text-anchor="middle"><text x="86" y="137">BAŞLANĞIC</text><text x="232" y="137">HƏRƏKƏT</text><text x="155" y="92" fill="#B6F36B">${p.label}</text></g><path d="M16 119 H304" stroke="#405341" stroke-width="1"/></svg>`;
}
function openExerciseGuide(name,group){
 const g=exerciseGuides[name]||{setup:"Avadanlığı bədən ölçünə uyğunlaşdır, sabit duruş al və hərəkətə yüngül çəkidən başla.",steps:["Hərəkəti tələsmədən, nəzarətli amplituda ilə icra et.","Hədəf əzələni işə sal, gövdəni sabit saxla.","Təkrarın hər iki mərhələsində çəkini nəzarətdə saxla."],breathing:"Güc sərf etdiyin mərhələdə nəfəs ver, geri qayıdarkən nəfəs al.",mistakes:["Həddən artıq ağır çəki seçmək","Hərəkəti sürətlə və impulsla etmək","Ağrıya baxmayaraq davam etmək"],muscles:group,type:"press"};
 $("#exerciseModalTitle").textContent=name;$("#exerciseMuscles").textContent="Hədəf əzələlər: "+g.muscles;
 $("#exerciseVisual").innerHTML=`<div class="visual-stage"><span>HƏRƏKƏT SXEMİ</span>${guideSvg(g.type,name)}<small>İki mərhələli icra sxemi · ox hərəkət istiqamətini göstərir</small></div>`;
 $("#exerciseSetup").textContent=g.setup;
 $("#exerciseSteps").innerHTML=g.steps.map(x=>`<li>${x}</li>`).join("");
 $("#exerciseQuickTip").textContent="Kiçik qeyd: "+(g.steps[0]||"Hərəkəti nəzarətlə icra et.")+" Tələsmə və texnikanı çəkidən üstün tut.";
 $("#exerciseBreathing").textContent=g.breathing;
 $("#exerciseMistakes").innerHTML=g.mistakes.map(x=>`<li>${x}</li>`).join("");
 $("#exerciseSafety").textContent="Təxmini işçi çəki yalnız başlanğıc göstəricisidir, bədən çəkisi güc səviyyəsini dəqiq göstərmir. İlk setdə yüngül çəki ilə yoxla. Təhlükəsizlik: əvvəlcə texnikanı öyrən. Ağrı, keyimə və ya başgicəllənmə olarsa dayan. Şübhən varsa məşqçidən canlı texniki yoxlama istə.";
 $("#exerciseModal").hidden=false;document.body.classList.add("modal-open");
}
function closeExerciseGuide(){$("#exerciseModal").hidden=true;document.body.classList.remove("modal-open");}
$$("[data-close-exercise]").forEach(x=>x.addEventListener("click",closeExerciseGuide));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#exerciseModal").hidden)closeExerciseGuide();});

function buildDailyReport(){
 const p=getProfile()||{};const t=p?calculateTargets(p):null;const d=currentWorkoutDays()[selectedWorkoutDay];
 const done=checked[selectedWorkoutDay]||[];
 const exRows=(d?.items||[]).map((e,i)=>{const alt=JSON.parse(localStorage.getItem("vyron-exercise-alternatives")||"{}")[e[0]]||e[0];const loads=JSON.parse(localStorage.getItem("vyron-personal-loads")||"{}");const load=loads[alt];
  return `<tr><td>${i+1}</td><td>${alt}</td><td>${e[2]}</td><td>${load!==undefined?load+" kq":"—"}</td><td>${done.includes(i)?"✓":"—"}</td></tr>`;}).join("");
 const meals=readTodayFood();
 const mealTotals=meals.reduce((a,x)=>({cal:a.cal+x.cal,protein:a.protein+x.protein,carbs:a.carbs+x.carbs,fat:a.fat+x.fat}),{cal:0,protein:0,carbs:0,fat:0});
 const mealRows=meals.map(m=>`<tr><td>${m.time||""}</td><td>${m.type||m.name||""}</td><td>${m.cal} kcal</td><td>B ${m.protein}q · K ${m.carbs}q · Y ${m.fat}q</td></tr>`).join("")||"<tr><td colspan=4>Bu gün üçün qida qeydi yoxdur</td></tr>";
 const water=waterMl||0;
 return `<h1>VYRON · Günlük hesabat</h1><p>${new Date().toLocaleDateString("az")}${p.name?" · "+p.name:""}</p>
 <h2>Qidalanma</h2><p>Qəbul edilən: ${mealTotals.cal} kcal · B ${mealTotals.protein}q · Y ${mealTotals.fat}q · K ${mealTotals.carbs}q</p>
 <p>Hədəf: ${t?Math.round(t.calories)+" kcal · B "+Math.round(t.protein)+"q · Y "+Math.round(t.fat)+"q · K "+Math.round(t.carbs)+"q":"—"}</p>
 <table>${mealRows}</table>
 <h2>Su qəbulu</h2><p>${water} ml${t?.water?(" / "+t.water+" ml"):""}</p>
 <h2>Məşq — ${d?.title||""}</h2><table><tr><th>#</th><th>Hərəkət</th><th>Set×Təkrar</th><th>İşçi çəki</th><th>Tamamlandı</th></tr>${exRows||"<tr><td colspan=5>Bugün üçün hərəkət yoxdur</td></tr>"}</table>`;
}
function downloadDailyPdf(){document.getElementById("printReport").innerHTML=buildDailyReport();document.title="VYRON-hesabat-"+localDateKey();window.print();}
function openPremium(){$("#premiumModal").hidden=false;document.body.classList.add("modal-open");}
function closePremium(){$("#premiumModal").hidden=true;document.body.classList.remove("modal-open");}
document.addEventListener("click",e=>{if(e.target.closest("[data-premium]"))openPremium();if(e.target.closest("[data-close-premium]"))closePremium();});
$("#buyPremium").addEventListener("click",()=>{localStorage.setItem("vyron-premium-test","1");closePremium();renderWeekdayPicker();renderExercises();renderMenu(getProfile()?.goal||"recomp");updateHomeDashboard();toast("Premium açıldı (test).");});
$("#restorePremium").addEventListener("click",()=>toast("Bərpa mağaza versiyasında işləyəcək."));
$("#finishWorkout").addEventListener("click",()=>{if(workoutLocked()){openPremium();return;}checked[selectedWorkoutDay]=currentWorkoutDays()[selectedWorkoutDay].items.map((_,i)=>i);localStorage.setItem("fitai-checks-by-day",JSON.stringify(checked));renderExercises();updateHomeDashboard();toast("Məşq tamamlandı ✓");});

(()=>{

const tr=s=>dict.get(s.trim().toLocaleLowerCase("az"));
function walk(n){
 if(n.nodeType===3){const v=tr(n.nodeValue);if(v&&v!==n.nodeValue.trim())n.nodeValue=v;return;}
 if(n.nodeType===1&&!["SCRIPT","STYLE"].includes(n.tagName))n.childNodes.forEach(walk);
}
// giriş ekranı (hesab yalnız bu cihazda saxlanılır)
const box=document.createElement("div");box.className="auth-backdrop";box.style.zIndex=40;
const hasUser=!!localStorage.getItem("vyron-user");
box.innerHTML=`<form class="auth-card profile-card"><h1>${hasUser?"Giriş":"Qeydiyyat"}</h1>
<label>E-poçt<input type="email" name="mail" required></label>
<label>Şifrə (ən azı 6 simvol)<input type="password" name="pass" minlength="6" required></label>
${hasUser?"":'<label>Cins<select name="sex" required><option value="" disabled selected>—</option><option value="female">Qadın</option><option value="male">Kişi</option></select></label>'}
<button class="primary full">${hasUser?"Daxil ol":"Hesab yarat"}</button></form>`;
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,"0")).join("");
box.querySelector("form").addEventListener("submit",async e=>{
 e.preventDefault();const f=e.target,mail=f.mail.value.trim().toLowerCase(),h=await hash(mail+":"+f.pass.value);
 if(hasUser){if(h!==localStorage.getItem("vyron-user")){toast(tr("E-poçt və ya şifrə səhvdir.")||"E-poçt və ya şifrə səhvdir.");return;}}
 else{localStorage.setItem("vyron-user",h);document.querySelector("#startGender").value=f.sex.value;document.querySelector("#gender").value=f.sex.value;
  const p=getProfile();if(p){p.gender=f.sex.value;saveProfile(p);}}
 sessionStorage.setItem("vyron-session","1");box.remove();
});
if(!sessionStorage.getItem("vyron-session"))document.body.append(box);
const end=document.createElement("div");end.className="profile-card full";
end.innerHTML='<label>Dil<select id="langSelect"><option value="az">Azərbaycan</option><option value="en">English</option><option value="ru">Русский</option></select></label><button type="button" class="primary" id="logout">Çıxış</button>';
document.querySelector("#profile").append(end);
const sel=end.querySelector("#langSelect");sel.value=lang;
sel.addEventListener("change",()=>{localStorage.setItem("vyron-lang",sel.value);location.reload();});
end.querySelector("#logout").addEventListener("click",()=>{sessionStorage.removeItem("vyron-session");location.reload();});
document.documentElement.lang=lang;
if(lang!=="az"){walk(document.body);new MutationObserver(m=>m.forEach(x=>x.type==="characterData"?walk(x.target):x.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true,characterData:true});}
})();
