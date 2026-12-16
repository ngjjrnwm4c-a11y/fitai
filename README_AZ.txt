FITAI - PULSUZ PWA PROTOTİPİ
================================

Bu paket FITAI-nin iPhone-da App Store olmadan istifadə edilə bilən ilkin veb tətbiqidir.

NƏ VAR?
- Mobil uyğun qara və neon yaşıl dizayn
- FITAI üçün xüsusi hazırlanmış tətbiq ikonu
- Əsas səhifə, məşq, qidalanma, AI Coach və profil bölmələri
- Məşq hərəkətlərini işarələmək
- Su sayğacı
- Profil məlumatlarını cihazda saxlamaq
- Offline açılış üçün service worker
- Ana ekrana əlavə edilə bilən PWA manifesti

MƏHDUDİYYƏTLƏR
- AI Coach hazırda lokal demo cavabları verir, real AI API qoşulmayıb.
- Kalori və menyu göstəriciləri nümunədir, tibbi/dietoloji tövsiyə deyil.
- Məlumatlar cihazın brauzer yaddaşında saxlanılır.
- Google Fonts və məşq banneri internet olduqda yüklənə bilər.

GITHUB PAGES İLƏ PULSUZ YAYIM
1. github.com saytında pulsuz hesab aç və daxil ol.
2. New repository yarat. Adı: fitai
3. Repository-ni Public seç.
4. Add file -> Upload files seç.
5. Bu qovluqdakı BÜTÜN faylları yüklə (qovluğun özünü deyil, içindəkiləri).
6. Commit changes düyməsinə bas.
7. Repository-də Settings -> Pages bölməsinə keç.
8. Build and deployment hissəsində Deploy from a branch seç.
9. Branch: main, folder: / (root) seç və Save et.
10. Bir neçə dəqiqə sonra saytın ünvanı belə olacaq:
    https://SENIN-GITHUB-ADIN.github.io/fitai/

IPHONE-A QURAŞDIRMA
1. iPhone-da Safari aç.
2. Yuxarıdakı GitHub Pages ünvanına daxil ol.
3. Share düyməsinə bas.
4. Add to Home Screen seç.
5. Add düyməsinə bas.
6. Ana ekranda FITAI ikonası görünəcək.

QEYD
PWA quraşdırmaq üçün sayt HTTPS üzərindən açılmalıdır. GitHub Pages bunu pulsuz təmin edir.
App Store-a yükləmək üçün Apple Developer hesabı və ayrıca yayım prosesi tələb olunur.

YENI V5:
- İlk açılışda məqsəd soruşulur: arıqlamaq, bədən yığmaq, formada qalmaq.
- Yaş, cins, boy, çəki və aktivliyə görə Mifflin-St Jeor BMR və TDEE təxmini hesablanır.
- Məqsədə uyğun kalori və makro hədəfləri, menyu nümunəsi.
- Su izləyicisi ml ilə işləyir, 250/500/750 ml əlavə etmə və çəkiyə əsaslanan təxmini hədəf.
- Arıqlama üçün ayrıca full-body/kardio həftəsi, əzələ artırma üçün split proqramı.
