(()=>{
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
const dict=new Map(rows.map(r=>[r[0].toLocaleLowerCase("az"),lang==="en"?r[1]:r[2]]));
const tr=s=>dict.get(s.trim().toLocaleLowerCase("az"));
function walk(n){
 if(n.nodeType===3){const v=tr(n.nodeValue);if(v&&v!==n.nodeValue.trim())n.nodeValue=v;return;}
 if(n.nodeType===1&&!["SCRIPT","STYLE"].includes(n.tagName))n.childNodes.forEach(walk);
}
// giriş ekranı (hesab yalnız bu cihazda saxlanılır)
const box=document.createElement("div");box.className="onboarding-backdrop";box.style.zIndex=30;
const hasUser=!!localStorage.getItem("vyron-user");
box.innerHTML=`<form class="onboarding-card profile-card"><h1>${hasUser?"Giriş":"Qeydiyyat"}</h1>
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
