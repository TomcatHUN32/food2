# Követelményspecifikáció

## 1. Alkalmazás áttekintése

### 1.1 Alkalmazás neve
Szesztestvérek Falatház - Teljes körű rendelési és admin rendszer

### 1.2 Leírás
Prémium Gourmet Dark / Rustic Luxury stílusú éttermi rendelési platform, amely magában foglalja a marketing landing oldalt, vendégoldali rendelési felületet, admin dashboardot és POS rendszert. A dizájn mély, füstös szénszürke/mattfekete hátterekkel, meleg réz, bronz és borostyánsárga fényekkel/kontúrokkal emeli ki a szaftos ételfotókat.

## 2. Felhasználók és használati esetek

### 2.1 Célfelhasználók
- Potenciális vendégek: Információt keresnek az étteremről
- Regisztrált vendégek: Rendelést adnak le, követik státuszát, kezelik profiljukat
- Premium előfizetők: Havi díjas tagok extra kedvezményekkel
- Admin felhasználók: Rendelések, termékek, statisztikák, futárok, kuponok kezelése
- POS felhasználók: Helyszíni rendelésfelvétel

### 2.2 Fő használati esetek
- Látogató megnyitja landing page-t → Információkat olvas → CTA gombra kattint → Átirányítás rendelési oldalra
- Vendég regisztrál/bejelentkezik → Böngészi étlapot → Kosárba helyez termékeket → Pénztárban leadja rendelést → Követi rendelés státuszát idővonalon
- Premium tag rendelést ad le → Automatikus kedvezmény/ingyenes szállítás alkalmazása → VIP prioritás
- Admin bejelentkezik → Kezeli rendeléseket/termékeket → Megtekinti statisztikákat → Zárja napot → Kijelentkezik
- POS felhasználó rendelést vesz fel → Kiválasztja típust → Tételeket kosárba helyez → Megjegyzést fűz → Leadja rendelést

## 3. Oldal struktúra és funkciók

### 3.1 Oldal hierarchia

```
├── Landing Page (/ vagy /landing)
│   ├── Hero szekció
│   ├── Statisztikák sáv
│   ├── Hogyan működik szekció
│   ├── YouTube videó szekció
│   ├── Jellemzők/előnyök szekció
│   ├── CTA szekció
│   └── Footer
├── Bejelentkezés & Regisztráció (/login, /register)
├── Rendelési oldal (/menu vagy /order)
│   ├── Étlap böngészés
│   ├── Intelligens Kosár Drawer
│   └── Pénztár (Checkout)
├── Rendelés Státusz Idővonal (/order-status/:id)
├── Felhasználói Profil (/profile)
│   ├── Kedvencek
│   ├── Rendelési előzmények
│   ├── Újrarendelés
│   ├── Tagsági szintek
│   └── Premium Klub előfizetés
├── POS felület
│   ├── Rendeléstípus választás
│   └── Tételszintű megjegyzés
└── Admin Dashboard
    ├── Navigációs side-bar
    ├── Rendelések
    ├── Termékek
    ├── Statisztika
    ├── Futárok (Dispatch + CRUD)
    ├── Kuponok
    ├── Nyitvatartás
    ├── Nap zárása (nyomtatható)
    ├── Futár zárás (nyomtatható)
    ├── Kijelentkezés
    └── Étterem oldal link
```

### 3.2 Landing Page (/ vagy /landing)

#### 3.2.1 Hero szekció
- Nagy cím: Szesztestvérek Falatház
- Alcím: Rövid bemutatkozó szöveg
- Étterem státusz: nyitva/zárva
- CTA gomb: 「Rendelek most →」
- Kattintásra átirányítás: /menu vagy /order

#### 3.2.2 Statisztikák sáv
- 400+ rendelés teljesítve
- 4.9★ értékelés
- 30 perc átlagos szállítás

#### 3.2.3 Hogyan működik szekció
- 1. lépés: Válassz - Böngészd az étlapot
- 2. lépés: Fizess - Add le a rendelést
- 3. lépés: Átvesz/Szállítás - Élvezd az ételt

#### 3.2.4 YouTube videó szekció
- Két beágyazott videó:
  + https://www.youtube.com/watch?v=3a54ukaJtyc
  + https://www.youtube.com/watch?v=pM_4sQznULI

#### 3.2.5 Jellemzők/előnyök szekció
- Hat kártya: Friss alapanyagok, Gyors kiszállítás, Online fizetés, Rendelés követés, GPS nyomkövetés, Széles étlap választék

#### 3.2.6 CTA szekció
- Végső felhívás szöveg
- CTA gomb: 「Rendelek most →」
- Átirányítás: /menu vagy /order

#### 3.2.7 Footer
- Kapcsolat információk
- Nyitvatartás
- Social media linkek

### 3.3 Bejelentkezés & Regisztráció

#### 3.3.1 UI elrendezés
- Osztott képernyős (Split Screen) design
- Bal oldal: Hangulatos, sötétített ételfotó/animáció (pl. burger)
- Jobb oldal: Letisztult, sötét beviteli mezők vékony réz színű kerettel
- Mezők fókuszkor borostyán fénnyel izzanak

#### 3.3.2 Bejelentkezés funkciók
- Email/felhasználónév mező
- Jelszó mező jelszó-megjelenítő ikonnal (szem ikon)
- Bejelentkezés gomb
- Google gyorsbejelentkezés gomb (OSS Google Login)
- Apple ID gyorsbejelentkezés gomb
- Regisztrációra váltás link

#### 3.3.3 Regisztráció funkciók
- Név mező
- Email mező
- Jelszó mező jelszó-megjelenítő ikonnal
- Jelszó megerősítés mező
- Regisztráció gomb
- Google gyorsregisztráció gomb (OSS Google Login)
- Apple ID gyorsregisztráció gomb
- Bejelentkezésre váltás link

### 3.4 Rendelési oldal (/menu vagy /order)

#### 3.4.1 Étlap böngészés
- Termékek megjelenítése kategóriák szerint
- Termék kártyák: kép, név, leírás, ár
- Kedvenc jelölés: szivecske ikon kattintásra kedvencekhez adás
- Premium tagok: áthúzott régi ár, kiemelt előfizetői ár
- Kosárba helyezés gomb

#### 3.4.2 Intelligens Kosár Drawer (Smart Cart)

##### 3.4.2.1 UI megjelenés
- Jobb oldalról beúszó panel (Side-drawer)
- Prémium sötét textúra, réz/borostyán kiemelések
- Termékek listája képpel, névvel, árral
- Darabszám-választó: - 1 + réz gombokkal
- Törlés gomb tétel mellett

##### 3.4.2.2 Kosár értéke csúszka
- Vizuális folyamatjelző sáv
- Szöveg: 「Még X Ft és ingyen szállítjuk!」 vagy 「Még X Ft és ajándékot kapsz!」
- Sáv kitöltődése a kosár értékének növekedésével

##### 3.4.2.3 Smart Upsell ajánló
- Kosár alján gyorsgombos ajánló képekkel
- Szöveg: 「Esetleg egy ropogós sültkrumpli vagy hideg Coca-Cola?」
- 「Kóstold meg a séfünk ajánlatát!」 szekció
- Egyetlen kattintással extra szósz vagy desszert hozzáadása

##### 3.4.2.4 Pénztár gomb
- Nagy, kiemelt gomb: 「Tovább a pénztárhoz」
- Kattintásra átirányítás: /checkout

### 3.5 Letisztult Pénztár (Checkout)

#### 3.5.1 Egyoldalas folyamat
- Egyetlen oldalon végiggördülő 3-lépéses folyamat:
  + 1. Személyes adatok
  + 2. Szállítás
  + 3. Fizetés

#### 3.5.2 Személyes adatok
- Név mező
- Telefonszám mező
- Email mező (előre kitöltve bejelentkezett felhasználónál)

#### 3.5.3 Szállítás
- Város legördülő menü
- Cím mező (utca, házszám)
- Checkbox: 「Cím mentése a profilba」
- Szállítási díj megjelenítése:
  + Ha Szuhogy: +500 Ft (kivéve Premium tagnál)
  + Egyéb város: alapértelmezett díj vagy ingyenes (Premium tagnál)

#### 3.5.4 Fizetés
- Nagy, jól kattintható gombok:
  + Készpénz
  + Bankkártya a futárnál
  + Online fizetés (Stripe/Barion)

#### 3.5.5 Rendelés leadása
- Végösszeg megjelenítése (termékek + szállítás - kedvezmények)
- 「Rendelés leadása」 gomb
- Kattintásra rendelés mentése, átirányítás: /order-status/:id

### 3.6 Rendelés Státusz Idővonal

#### 3.6.1 Függőleges idővonal
- Socket.io élő frissítés (frissítés nélkül)
- Réz/borostyán fényekkel kiemelt lépések:
  + Rendelés leadva
  + Konyhán készül
  + Futárnál van
  + Megérkezett! Jó étvágyat!
- Aktuális lépés kiemelése
- Admin státuszváltáskor azonnali frontend frissítés
- Diszkrét, prémium hangjelzés státuszváltáskor

#### 3.6.2 Népszerű ételeink ajánló
- Idővonal alatt ajánló szekció
- Népszerű ételek megjelenítése képpel, névvel, árral
- Kosárba helyezés gomb

### 3.7 Felhasználói Profil (/profile)

#### 3.7.1 Kedvencek
- Kedvenc ételek listája
- Szivecskézett ételek megjelenítése képpel, névvel, árral
- Kosárba helyezés gomb
- Kedvencből eltávolítás gomb

#### 3.7.2 Rendelési előzmények
- Korábbi rendelések listája
- Rendelésszám, dátum, összeg, státusz
- Rendelés részletek megtekintése gomb

#### 3.7.3 Újrarendelés
- Korábbi rendelések mellett 「Ugyanezt kérem újra」 gomb
- Kattintásra teljes múltkori kosár visszadobása
- Mentett szuhogyi cím és szállítási díj automatikus alkalmazása

#### 3.7.4 Tagsági szintek (Hűségprogram)
- Pontgyűjtés: 4000 Ft = 1 pont
- Szintek:
  + Bronz Tag: üdvözlő kupon
  + Ezüst Tag: ajándék házi szósz a rendelés mellé
  + Arany Tag: fix kedvezmény + VIP törődés
- Aktuális szint és pontszám megjelenítése
- Következő szintig hiányzó pontok megjelenítése

#### 3.7.5 Falatház Premium Klub
- Havi előfizetés csatlakozás gomb
- Előfizetés leírása:
  + Szuhogy cím: -10% kedvezmény + VIP Priority
  + Nem Szuhogy cím: Ingyenes szállítás
- Stripe/Barion ismétlődő fizetés integráció
- Előfizetés státusz megjelenítése
- Lemondás gomb
- Premium tagok: arany színű PREMIUM TAG jelzés

### 3.8 POS felület

#### 3.8.1 Rendeléstípus választás
- Rendelésfelvétel kezdetekor típus választó:
  + Szállítás
  + Elvitel
  + Beülős
- Kiválasztott típus megjelenik rendelés adatai között

#### 3.8.2 Tételszintű megjegyzés
- Kosárba rakott tételekhez megjegyzés mező
- Megjegyzés szöveg mentése tételhez
- Megjegyzés megjelenítése rendelés részleteiben

### 3.9 Admin Dashboard

#### 3.9.1 Navigációs side-bar (mobil)
- Hamburger menü gomb képernyő tetején
- Kattintásra oldalsó Sheet panel kinyílik
- Menüpontok: Rendelések, Termékek, Statisztika, Futárok, Kuponok, Nyitvatartás, Nap zárása, Futár zárás, Kijelentkezés, Étterem oldal link
- Bezárás: kattintás panel melletti területre vagy bezárás gombra

#### 3.9.2 Rendelések

##### 3.9.2.1 Rendelések listázása
- Táblázatos vagy kártya formátum
- Szállítás: rendelésszám, típus, vevő neve, telefonszáma, státusz, összeg, időpont
- Elvitel: rendelésszám, 「Elvitel」, státusz, összeg, időpont
- Beülős: rendelésszám, 「Beülős」, státusz, összeg, időpont

##### 3.9.2.2 Rendelés státusz kezelése
- Elérhető státuszok: Új, Elfogadva, Kész, Kiadva, Törölve
- Státusz kiválasztása dropdown-ból
- Státuszváltáskor Socket.io esemény küldése frontend-nek
- Rendelés frissítése

##### 3.9.2.3 Rendelés részletek
- Rendelésszám, típus, vevő adatok (csak szállításnál), tételek megjegyzésekkel, összeg, fizetési mód, státusz, időpont

#### 3.9.3 Termékek
- Termékek listázása és kezelése

#### 3.9.4 Statisztika
- Statisztikai adatok megjelenítése

#### 3.9.5 Futárok

##### 3.9.5.1 Futár kiosztás (Dispatch)
- Meglévő futár kiosztás funkció

##### 3.9.5.2 Futárok kezelése (CRUD)
- Futárok listája: név, email, telefon
- Új futár hozzáadása gomb → Űrlap: név, email, telefon, Mentés, Mégse
- Szerkesztés gomb → Előre kitöltött űrlap → Mentés
- Törlés gomb → Megerősítő dialógus → Törlés

#### 3.9.6 Kuponok
- Kuponok kezelése

#### 3.9.7 Nyitvatartás
- Nyitvatartási idők kezelése

#### 3.9.8 Nap zárása (nyomtatható)
- Zárási dátum, összesített bevételek, fizetési mód bontás, futár bevételek, rendelési lista
- Nyomtatás gomb → Nyomtatóbarát nézet (CSS print media query)

#### 3.9.9 Futár zárás (nyomtatható)
- Zárási dátum, futár neve, futár bevételek, futár rendeléseinek listája
- Nyomtatás gomb → Nyomtatóbarát nézet

#### 3.9.10 Kijelentkezés
- Token törlése localStorage-ből
- Átirányítás: /

#### 3.9.11 Étterem oldal link
- Átirányítás étterem nyitó oldalára (OnlineOrdering)

## 4. Design specifikáció

### 4.1 Gourmet Dark / Rustic Luxury stílus
- Háttér: mély, füstös szénszürke/mattfekete
- Kiemelések: meleg réz, bronz, borostyánsárga fények/kontúrok
- Textúrák: letisztult, prémium felületek
- Ételfotók: szaftos, jól megvilágított képek kiemeléssel

### 4.2 Színek
- Brand szín: #e73423 (piros-narancs)
- Háttér: szénszürke/mattfekete (#1a1a1a, #0d0d0d)
- Kiemelések: réz (#b87333), bronz (#cd7f32), borostyánsárga (#ffbf00)
- Szöveg: világos szürke/fehér (#f5f5f5, #ffffff)

### 4.3 Betűtípusok
- Fejlécek: Bricolage Grotesque (félkövér, nagybetűs, 44-80px)
- Szöveg: Barlow
- Betöltés: Google Fonts

### 4.4 UI elemek
- Gombok: lekerekített pill-gombok (border-radius: 9999px), réz/borostyán kiemelés hover-kor
- Beviteli mezők: vékony réz színű keret, borostyán fény fókuszkor
- Kártyák: sötét háttér, finom árnyék, réz kontúr
- Side-bar/Drawer: oldalsó panel slide-in/slide-out animációval

### 4.5 Animációk
- Fade-in effektek
- Scroll-triggered megjelenések
- CSS transition alapú animációk
- Side-bar/Drawer slide animáció
- Kosár értéke csúszka animált kitöltődés

### 4.6 Reszponzivitás
- Desktop és mobil nézet támogatása
- Mobil eszközön side-bar navigáció

## 5. Üzleti szabályok és logika

### 5.1 Routing szabályok
- Landing page: / vagy /landing
- Bejelentkezés: /login
- Regisztráció: /register
- Rendelési oldal: /menu vagy /order
- Pénztár: /checkout
- Rendelés státusz: /order-status/:id
- Profil: /profile
- Admin Dashboard: külön route
- Kijelentkezés után átirányítás: /

### 5.2 Autentikáció
- Token alapú hitelesítés
- Token tárolása: localStorage
- Kijelentkezéskor token törlése
- Google Login: OSS Google Login módszer használata
- Apple ID Login: Apple Sign-In integráció

### 5.3 Szállítási díj logika
- Város választó: legördülő menü
- Ha Szuhogy kiválasztva:
  + Nem Premium tag: +500 Ft szállítási díj
  + Premium tag (isPremium: true): -10% kedvezmény kosár végösszegéből + VIP Priority
- Ha nem Szuhogy:
  + Nem Premium tag: alapértelmezett szállítási díj
  + Premium tag: 0 Ft szállítási díj (ingyenes)

### 5.4 Premium Klub logika
- Előfizetés: Stripe/Barion ismétlődő fizetés
- Adatbázis: isPremium: true mező
- Kedvezmények automatikus alkalmazása pénztárban:
  + Szuhogy cím: -10% kosár végösszeg + VIP Priority
  + Nem Szuhogy cím: 0 Ft szállítási díj
- Premium tag jelzés: arany színű PREMIUM TAG
- Étlapon: áthúzott régi ár, kiemelt előfizetői ár

### 5.5 Hűségprogram logika
- Pontgyűjtés: 4000 Ft rendelés = 1 pont
- Sikeres rendelés után automatikus pontjóváírás
- Szintek:
  + Bronz Tag: 0-9 pont → üdvözlő kupon
  + Ezüst Tag: 10-29 pont → ajándék házi szósz
  + Arany Tag: 30+ pont → fix kedvezmény + VIP törődés

### 5.6 Rendelés státusz frissítés
- Admin státuszváltáskor Socket.io esemény: order_status_update
- Frontend Socket.io listener: azonnali idővonal frissítés
- Diszkrét hangjelzés lejátszása státuszváltáskor

### 5.7 Kosár értéke csúszka logika
- Küszöbérték beállítása (pl. 5000 Ft ingyenes szállításhoz)
- Kosár értékének folyamatos számítása
- Hiányzó összeg megjelenítése: 「Még X Ft és ingyen szállítjuk!」
- Küszöb elérése után: 「Gratulálunk! Ingyenes szállítás!」

### 5.8 Újrarendelés logika
- Korábbi rendelés tételeinek lekérése
- Tételek kosárba helyezése
- Mentett cím és szállítási díj automatikus alkalmazása
- Átirányítás: /checkout

### 5.9 Kedvencek logika
- Szivecske ikon kattintásra kedvencekhez adás/eltávolítás
- Kedvencek mentése felhasználói profilban
- Kedvencek megjelenítése /profile oldalon

### 5.10 POS rendeléstípus logika
- Rendeléstípus választása kötelező
- Kiválasztott típus mentése rendelés adatai között
- Rendeléstípus megjelenítése admin felületen és rendelés részleteiben

### 5.11 Tételszintű megjegyzés logika
- Megjegyzés opcionális
- Megjegyzés mentése tételhez
- Megjegyzés megjelenítése rendelés részleteiben és konyhai nyomtatványon

## 6. Backend végpontok és Socket események

### 6.1 API végpontok
- /api/orders: rendelések CRUD
- /api/settings: beállítások kezelése
- /api/cities: városok listája szállítási díjakkal
- /api/users: felhasználók kezelése
- /api/favorites: kedvencek kezelése
- /api/loyalty: hűségprogram pontok kezelése
- /api/premium: Premium előfizetés kezelése

### 6.2 Socket.io események
- order_status_update: rendelés státusz változás
- new_order: új rendelés érkezett

## 7. Kivételek és határesetek

| Helyzet | Kezelés |
|---------|--------|
| YouTube videó nem tölthető be | Placeholder kép megjelenítése |
| Státusz információ nem elérhető | Alapértelmezett szöveg |
| CTA gomb kattintás sikertelen | Hibaüzenet |
| Google Fonts betöltés sikertelen | Fallback betűtípus |
| Token hiányzik vagy érvénytelen | Átirányítás /login |
| Socket.io kapcsolat megszakad | Újracsatlakozás, hibaüzenet |
| Hangjelzés lejátszás sikertelen | Csendes folytatás |
| Stripe/Barion fizetés sikertelen | Hibaüzenet, újrapróbálkozás |
| Város nem található | Alapértelmezett szállítási díj |
| Premium státusz ellenőrzés sikertelen | Nem Premium tagként kezelés |
| Kedvenc hozzáadás sikertelen | Hibaüzenet |
| Újrarendelés sikertelen | Hibaüzenet |
| Futár mentése sikertelen | Hibaüzenet |
| Email formátum hibás | Validációs hibaüzenet |
| Telefon formátum hibás | Validációs hibaüzenet |
| Rendeléstípus nem választott | Figyelmeztetés |
| Megjegyzés mentése sikertelen | Hibaüzenet |

## 8. Elfogadási kritériumok

1. Látogató megnyitja landing page-t (/)
2. Hero szekció, statisztikák, hogyan működik, YouTube videók, jellemzők, CTA, footer megjelennek
3. Látogató CTA gombra kattint
4. Átirányítás /menu oldalra
5. Látogató regisztrál (/register) osztott képernyős felületen Google/Apple ID-val vagy email/jelszóval
6. Látogató böngészi étlapot, szivecskézi kedvenc ételt
7. Látogató kosárba helyez tételeket
8. Intelligens kosár drawer megnyílik, upsell ajánló megjelenik
9. Látogató pénztárhoz megy (/checkout)
10. Látogató kitölti személyes adatokat, kiválasztja Szuhogy várost
11. Rendszer automatikusan hozzáadja +500 Ft szállítási díjat (ha nem Premium tag)
12. Látogató kiválasztja fizetési módot, leadja rendelést
13. Átirányítás /order-status/:id oldalra
14. Függőleges idővonal megjelenik Socket.io élő frissítéssel
15. Admin státuszt vált admin felületen
16. Frontend idővonal azonnal frissül, hangjelzés lejátszódik
17. Látogató megnyitja profilt (/profile)
18. Kedvencek, rendelési előzmények, tagsági szint, Premium Klub előfizetés megjelennek
19. Látogató csatlakozik Premium Klubhoz Stripe/Barion fizetéssel
20. Következő rendelésnél automatikus kedvezmény/ingyenes szállítás alkalmazása

## 9. Jelen verzióban nem megvalósított funkciók

- Többnyelvű támogatás
- Dinamikus statisztikák backend-ből
- Felhasználói vélemények megjelenítése
- Blog szekció
- Foglalási funkció
- Interaktív térkép étterem helyszínnel
- Newsletter feliratkozás
- Chatbot integráció
- Élő térképes futárkövetés (helyette idővonal)
- Ajándékkártya vásárlás
- Törzsvásárlói pontok beváltása termékekre