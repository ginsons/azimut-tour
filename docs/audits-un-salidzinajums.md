# Kāpēc pašreizējā Mozello mājaslapa zaudē klientus — salīdzinājums ar mūsu piedāvājumu

Izpētot **SIA "AZIMUT TOUR"** pašreizējo tiešsaistes klātbūtni, tika konstatēts, ka domēns `www.azimuttour.com` pašlaik nedarbojas (DNS kļūda), savukārt aktīvā tīmekļa vietne atrodas bezmaksas apakšdomēnā `https://azimuttour.mozellosite.com/`.

Zemāk ir konkrēts, uz reāliem faktiem balstīts skaidrojums, kāpēc esošā lapa šobrīd bremzē klientu uzticību un pieteikumu skaitu, un kā mūsu jaunais risinājums to atrisina.

---

## 1. Domēna un uzticamības problēma
* **Esošā lapa:** Klients redz bezmaksas adresi `azimuttour.mozellosite.com` un apakšā milzīgu uzmācīgu Mozello reklāmas joslu ar pogu *"Izveido savu mājaslapu ar Mozello!"* un saiti *"Ziņot par pārkāpumu"*. Tūrisma nozarē, kur klienti uztic simtiem vai tūkstošiem eiro par ceļojumu, tas būtiski mazina profesionālu uzticamību.
* **Mūsu risinājums:** Lapa tiek uzstādīta uz Jūsu personīgā domēna (piem., `azimuttour.lv` vai `azimuttour.com`) ar bezmaksas HTTPS drošības sertifikātu un **pilnībā bez jebkādām svešām reklāmām**.

## 2. Pilnībā tukša sākumlapa (nav nevienas pogas vai aicinājuma)
* **Esošā lapa:** Atverot sākumlapu, zem galvenā attēla saturs ir **pilnīgi tukšs**. Apmeklētājs neredz ne pakalpojumus, ne galamērķus, ne tālruni, ne PTAC licenci `T-2019-140`, ne pogu *"Pieprasīt piedāvājumu"*. Turklāt krievu versijā Mozello reklāmas josla daļēji aizsedz pašu saukli.
* **Mūsu risinājums:** Jau pirmajā sekundē apmeklētājs redz licenci `T-2019-140`, skaidru piedāvājumu, ātro ceļojuma pieprasījuma formu, populārākos galamērķus (Turcija, Grieķija, Ēģipte, Itālija/Spānija, sanatorijas), visus 7 pakalpojumus un 1-klikšķa saziņu pa tālruni vai WhatsApp.

## 3. Salauztas kontaktu saites un grūta saziņa telefonā
* **Esošā lapa:**
  * E-pasta saite `nataljad.travel@gmail.com` kodā ir bojāta (`href="mailto:"` ir tukšs), tāpēc klikšķis uz e-pasta nestrādā.
  * Tālruņu numuri (`+371 22301122`, `+371 28630533`) ir vienkāršs teksts — no telefona tos nevar uzreiz piezvanīt ar vienu pieskārienu.
  * Nav WhatsApp pogas un nav norādīts biroja darba laiks.
  * Kontaktu lapā Mozello reklāmas josla sākotnēji aizsedz pašu pogu **"Nosūtīt"**.
* **Mūsu risinājums:** Strādājošas `tel:` un `mailto:` saites, ērta WhatsApp poga, biroja darba laiks, interaktīva Google karte un pārskatāma pieprasījuma forma, kurā automātiski tiek ierakstīts klienta izvēlētais galamērķis vai pakalpojums.

## 4. Salauzta mobilā versija (lielākā daļa klientu skatās no telefona!)
* **Esošā lapa:** Sadaļā *"Pakalpojumi"* 8 tūroperatoru logotipi (Novatours, Coral Travel, TEZ TOUR, Join UP! u.c.) ievietoti fiksētā HTML tabulā (618 px platumā), kas telefonā (390 px ekrānā) izlaužas ārpus ekrāna un nogriež 3 no 4 kolonnām. Paša reklāmas josla telefonā aizņem ~22.5% ekrāna augstuma.
* **Mūsu risinājums:** 100% adaptīvs dizains visiem ekrāniem — telefonā, planšetē un datorā viss kārtojas glīti, ātri un bez horizontālās ritināšanas.

## 5. Vājš Google SEO un vizuālais kontrasts
* **Esošā lapa:**
  * Nav Google apraksta (`meta description`) un nav Open Graph tagu (daloties ar saiti Facebook/WhatsApp, neparādās glīts priekšskatījums).
  * Nevienai lapai nav `<h1>` virsraksta saturā — vienīgais `<h1>` visā kodā pieder Mozello reklāmai!
  * Galvenajā attēlā balts teksts uz gaiša ūdens/smilšu fona (tikai 12% aptumšojums) ir grūti lasāms.
  * Logotips ir JPEG ar baltu taisnstūra fonu; krievu valodas versijā ir drukas kļūda (*"Венгрии. Польши"*) un nevienāda lielo burtu lietošana izvēlnē (*"УСЛУГИ"*).
  * Valodas pārslēgšana vienmēr izmet atpakaļ uz sākumlapu.
* **Mūsu risinājums:** Tīra SEO struktūra abās valodās (LV un RU), vektora SVG logotips bez baltā fona, skaidrs kontrasts, un valodas pārslēgšana notiek uz vietas, nezaudējot pozīciju lapā.

## 6. Izmaksas un nākotnes brīvība (Mozello abonements vs. Netlify €0/mēn.)
* **Esošā lapa:** Lai noņemtu Mozello reklāmas un pieslēgtu savu domēnu, jāveic regulārs mēneša/gada maksājums Mozello, taču platforma joprojām ierobežo dizainu un liedz ieviest individuālas automatizācijas.
* **Mūsu risinājums:**
  * **€0/mēn. servera maksa** uz uzticamā globālā **Netlify** bezmaksas plāna (klients maksā tikai par savu domēnu ~€12–15/gadā).
  * **Klienta Admin Panelis (`/cms/`):** Jūs paši jebkurā brīdī bez programmēšanas zināšanām varat mainīt tālruņus, cenas, fotogrāfijas, pievienot vai dzēst ceļojumu piedāvājumus abās valodās.
  * **Gatava nākotnes izaugsmei:** Jebkurā brīdī varam pieslēgt automātisku e-pastu apstrādi, CRM tabulu vai tiešsaistes biļešu/pakalpojumu/dāvanu karšu tirdzniecību ar kartes un internetbankas maksājumiem (Klix / Stripe / MakeCommerce).
