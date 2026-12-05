# Upoznavanje sa projektom: lokalni vodiči za skejt, BMX, trotinet i rolere

## O projektu

Ovaj dokument upoznaje Claude sa projektom koji naš tim razvija na hakatonu: veb aplikacijom koja turiste povezuje sa lokalnim vozačima skejta, BMX-a, trotineta i rolera. Turista nalazi vodiča, rezerviše turu, po potrebi iznajmljuje opremu i plaća, a vodič prihvata, vodi turu i dobija isplatu. Ispod su opisani problem, korisnici, tokovi za obe strane, poslovna pravila i tehničke odluke koje smo doneli.

Korisnici su uglavnom strani turisti, pa je interfejs na engleskom, sa pripremom za više jezika.

## Zadatak hakatona i šta žiri ocenjuje

Zadatak: digitalno rešenje koje povezuje turiste sa lokalnim vodičima i pomaže im da se pronađu, dogovore i veruju jedni drugima. Žiri ocenjuje proizvod i biznis zajedno, pa svaka funkcija mora da ima razlog u poslovnom modelu.

Šta žiri očekuje od proizvoda:

- **Radi, nije klikabilan prototip.** Prava baza, prava logika, pravi tokovi.
- **Ceo put sa obe strane:** od prvog koraka turiste do dogovora sa vodičem, i šta za to vreme vidi i radi vodič.
- **Pokrenut i spreman na računaru za prezentaciju.** Žiri može da traži da se nešto pokaže uživo.
- **Žiri posle prezentacije pokreće izvorni kod.** Instalacija i pokretanje moraju biti jednostavni i opisani u README.
- **Tehnički kvalitet se ocenjuje:** kako je rešenje napravljeno, koliko odgovorno postupa sa podacima korisnika i da li može da raste sa biznisom.
- **Tim mora da objasni tehničke odluke:** zašto taj pristup, šta je svesno pojednostavljeno i šta bi bilo sledeće.

## Proizvod, problem i ciljna grupa

Globalna platforma koja turiste povezuje sa lokalnim vozačima skejta, BMX-a, trotineta i rolera koji im pokazuju grad, spotove i scenu. Konačan naziv još nije izabran. Start je u gradovima gde je potražnja već dokazana (Barselona, Lisabon, Berlin, Pariz, Beograd), a platforma je zamišljena tako da radi u bilo kom gradu.

**Problem turiste:** u stranom gradu ne zna gde se bezbedno vozi, koji spotovi još postoje i kome može da poveri dete. Aplikacije sa mapama spotova daju tačku na mapi, ne čoveka.

**Problem vodiča:** lokalni vozač zna sve o svojoj sceni, ali od toga nema prihod, a na opštim platformama se izgubi među hiljadama tura.

**Ko su korisnici (iz naše analize 78 recenzija postojećih skejt tura na Airbnb-ju i Withlocals-u):**

| Grupa                                         | Udeo kupaca | Šta im treba u proizvodu                                                          |
| --------------------------------------------- | ----------- | --------------------------------------------------------------------------------- |
| Roditelj sa detetom ili tinejdžerom koji vozi | 60%         | Poverenje, proveren vodič, pravila za decu, iznajmljivanje opreme, roditelj plaća |
| Odrasli početnik                              | 21%         | Filter po nivou, čas za početnike, oprema                                         |
| Iskusan vozač na putu                         | 11%         | Spotovi koje lokalci znaju, snimanje                                              |
| Poklon za partnera                            | 7%          | Rezervacija za drugu osobu                                                        |

93% kupaca čije se mesto vidi su turisti iz drugih zemalja. Na Tripadvisor forumima roditelji planiraju odmor oko skejt parka i traže iznajmljivanje trotineta i daske, jer ne žele da ih nose u avionu.

**Glavna poruka proizvoda:** roditelj je često onaj koji plaća, a ne vozač. Zato sajt govori i njemu: bezbednost, proveren vodič, recenzije drugih roditelja.

## Tok za turistu i roditelja

Turista od početne strane do potvrđene i plaćene ture stiže u nekoliko koraka, a posle ture ocenjuje vodiča.

1. **Početna strana:** pretraga po gradu, datumu i disciplini (skejt, BMX, trotinet, roleri). Kratko objašnjenje za roditelje: provereni vodiči, zaštitna oprema, depozit, recenzije.
2. **Učesnici:** turista dodaje svakog učesnika posebno, jer porodica može da dođe sa dvoje dece različitog uzrasta. Za svakog: ime, uzrast, disciplina, nivo (početnik, srednji, iskusan) i čekiranje „Imam svoju opremu“ ili „Treba mi oprema“ sa podacima za veličinu (vidi Iznajmljivanje opreme). Trenutno, dok nema posebnih učesnika ni iznajmljivanja, zahtev ima jedan checkbox za celu grupu: da li imaju svoju opremu (vozilo, kaciga i štitnici gde treba).
3. **Rezultati:** samo vodiči koji su slobodni u tom terminu, voze tu disciplinu, rade sa tim nivoom i uzrastom i imaju potrebnu opremu u potrebnoj veličini. Filteri: cena, jezik, ocena, snimanje.
4. **Profil vodiča:** fotografija, kratak opis, klipovi, jezici, discipline, nivoi, oznaka „Proveren“, ponude sa cenama (tura po spotovima, čas, snimanje), oprema za iznajmljivanje sa veličinama, recenzije, prosek ocena i okvirna zona grada. Tačna lokacija sastanka i spotova nije vidljiva pre potvrde.
5. **Rezervacija:** izbor ponude i termina, pregled cene po stavkama (tura, snimanje, oprema po učesniku, depozit), prihvatanje uslova i pravila za maloletnike, plaćanje karticom (test mod).
6. **Čekanje potvrde:** rezervacija je u statusu „Zahtev poslat“ dok vodič ne prihvati, odbije ili predloži drugi termin. Ako vodič ne odgovori u roku (npr. 24 sata), zahtev ističe i novac se oslobađa.
7. **Potvrda:** posle prihvatanja turista vidi tačno mesto sastanka, plan i kontakt kroz poruke u aplikaciji. Turista u zahtevu ostavlja broj telefona (obavezno, sa pozivnim brojem države), a vodič ga vidi tek kad prihvati zahtev. E-mail se ne prikazuje.
8. **Na dan ture:** roditelj u aplikaciji vidi i potvrđuje stanje opreme koje je vodič fotografisao.
9. **Posle ture:** ocena 1–5 i tekst, samo za završene ture. Ako je naručeno snimanje, link do snimka. Depozit se oslobađa.
10. **Moje rezervacije:** lista sa statusima i mogućnošću otkazivanja po pravilima.

## Tok za vodiča i admina

Vodič se sam prijavljuje, postavlja ponudu i opremu, prima zahteve i vidi zaradu. Admin samo proverava vodiče i rešava sporove.

**Vodič:**

1. **Prijava i profil:** ime, grad, discipline, nivoi i uzrasti sa kojima radi, jezici, opis, fotografija, linkovi do klipova.
2. **Provera:** otpremanje dokumenta za proveru identiteta (u demu simulirano). Dok admin ne odobri, profil nije javan.
3. **Ponude:** tura po spotovima, čas, snimanje kao dodatak; za svaku trajanje, cena, najviše učesnika, minimalni uzrast.
4. **Kalendar:** slobodni termini po danima.
5. **Oprema:** unos opreme koju iznajmljuje (vidi Iznajmljivanje opreme), uključujući opremu iz partnerske radnje.
6. **Lokacije:** mesto sastanka i spotovi za svaku ponudu, vidljivi turisti tek posle potvrde.
7. **Zahtevi:** lista sa učesnicima, uzrastima, nivoima i potrebnom opremom; akcije Prihvati, Odbij, Predloži drugi termin.
8. **Na dan ture:** ček-lista i fotografije opreme pre i posle ture, prijava štete sa fotografijama, oznaka „Tura završena“.
9. **Zarada:** po turi i ukupno, sa jasno prikazanom provizijom platforme i isplatom vodiču i partnerskoj radnji.
10. **Recenzije:** pregled i odgovor na recenziju.

**Admin (minimalno):**

- odobravanje i odbijanje vodiča
- pregled rezervacija i statusa
- rešavanje prijava štete: koliko se naplaćuje iz depozita
- pregled glavnog merila uspeha (vidi Demo podaci)

## Iznajmljivanje opreme

Svaki učesnik pri rezervaciji čekira da li ima svoju opremu. Ako nema, iznajmljuje komplet od vodiča za 20 €, a sistem nudi samo vodiče koji u tom terminu imaju tu opremu u toj veličini.

**Odakle vodiču oprema:**

- **Vodičeva lična oprema** (MVP): vodič unese šta ima.
- **Partnerska radnja** (MVP): lokalna skejt ili bike radnja čija je oprema dostupna vodiču; vodič je preuzme pre ture i vrati posle. Najvažnije za dečje veličine.
- **Oprema platforme od sponzora** (posle MVP-a): platforma daje opremu vodiču na korišćenje; vlasnik ostaje platforma. Model podataka to podržava od početka.

**Podaci za veličinu koje turista unosi po učesniku:**

| Oprema            | Šta se unosi     | Kako se označava veličina u inventaru                  |
| ----------------- | ---------------- | ------------------------------------------------------ |
| Roleri            | broj cipele (EU) | opseg, npr. 33–36, jer su dečji roleri obično podesivi |
| Trotinet          | visina u cm      | opseg visine vozača                                    |
| BMX               | visina u cm      | prečnik točka: 16, 18 ili 20 inča, sa opsegom visine   |
| Skejt             | uzrast           | širina daske, npr. dečja (do 7,5 inča) ili standardna  |
| Kaciga i štitnici | uzrast           | S, M, L                                                |

**Pravila:**

1. **Komplet = sprava + kaciga + štitnici.** Za maloletnike su kaciga i štitnici obavezni, čak i kad imaju svoju spravu (tada se kaciga i štitnici izdaju bez naplate ili uz potvrdu da ih dete ima).
2. **Inventar:** svaki komad opreme ima vlasnika (vodič, partnerska radnja ili platforma), vrstu, veličinu kao opseg, količinu i stanje.
3. **Zaključavanje:** potvrđena rezervacija zaključava komade opreme za taj termin (sa vremenom za pripremu pre i posle), da se isti par rolera ne izda dvema porodicama. Provera dostupnosti i zaključavanje idu zajedno, u jednoj transakciji, da dve istovremene rezervacije ne bi uzele isti komad.
4. **Rezervna opcija:** ako vodič nema veličinu, sistem proverava opremu partnerske radnje povezane sa vodičem.
5. **Depozit:** pri plaćanju se na kartici zadrži 50 € po kompletu (samo blokada, ne naplata). Oslobađa se automatski posle uredne predaje.
6. **Pre i posle ture:** vodič fotografiše opremu i štiklira stanje (točkovi, kočnice, kaciga), roditelj potvrđuje. Normalno habanje je pokriveno cenom; za oštećenje vodič prijavljuje štetu, a admin odlučuje koliko se naplaćuje iz depozita.

## Poslovna pravila i cene

Platforma zarađuje proviziju samo na održanim turama i dodacima. Sve stope su na jednom mestu u konfiguraciji, da bi se lako menjale.

| Stavka                                            | Cena                                              | Udeo platforme | Ostatak ide                     |
| ------------------------------------------------- | ------------------------------------------------- | -------------- | ------------------------------- |
| Tura ili čas                                      | određuje vodič (prosečno oko 55 € po rezervaciji) | 15%            | vodiču                          |
| Snimanje i montaža                                | 20 €                                              | 20%            | vodiču                          |
| Iznajmljivanje kompleta, oprema vodiča            | 20 € po učesniku                                  | 20% (4 €)      | vodiču (16 €)                   |
| Iznajmljivanje kompleta, oprema partnerske radnje | 20 € po učesniku                                  | 20% (4 €)      | radnji 8 €, vodiču 8 €          |
| Depozit za opremu                                 | 50 € po kompletu                                  | 0              | blokada na kartici, oslobađa se |

Provizija od 15% je namerno niža od Airbnb-a, koji za iskustva uzima 20%.

**Ostala pravila:**

- Nalog mogu da otvore samo punoletni. Maloletnik može biti samo učesnik, a roditelj ili staratelj mora biti prisutan na turi, što vodič potvrđuje.
- Otkazivanje: turista više od 24 sata pre ture dobija ceo iznos nazad; manje od 24 sata, vodič zadržava 50%. Zbog vremena (kiša) besplatno pomeranje termina.
- Vodič koji otkaže: turista dobija ceo iznos nazad.
- Recenziju može da ostavi samo turista sa završenom turom, jednom po rezervaciji. Trenutno: zahtev je prihvaćen i dan ture je prošao (u vremenskoj zoni grada). Javno se prikazuje ime i inicijal prezimena autora; odgovor vodiča na recenziju još nije urađen.
- Turista ne može da otkaže zahtev posle dana ture.
- Statusi rezervacije: Zahtev poslat, Prihvaćena, Predložen drugi termin, Odbijena, Istekla, Otkazana, U toku, Završena, Sporna (šteta).
- Novac se naplaćuje tek kad vodič prihvati; do tada je samo blokiran.

## Model podataka

Osnovni entiteti sa kojima aplikacija radi. Iznosi novca se čuvaju u centima sa valutom, a termini sa vremenskom zonom grada.

| Entitet              | Ključna polja                                                                                            |
| -------------------- | -------------------------------------------------------------------------------------------------------- |
| User                 | email, ime, lozinka (heš), uloga: tourist, guide, admin; jezik                                           |
| City                 | naziv, država, vremenska zona, valuta                                                                    |
| GuideProfile         | user, city, opis, jezici, discipline, nivoi, min. uzrast, status provere, prosek ocena                   |
| PartnerShop          | naziv, city, adresa, kontakt, udeo u iznajmljivanju; veza sa vodičima                                    |
| Offering             | guide, tip (tura, čas), disciplina, trajanje, cena, max učesnika, min. uzrast, mesto sastanka (privatno) |
| AvailabilitySlot     | guide, početak, kraj                                                                                     |
| EquipmentItem        | vlasnik (guide, shop ili platform), vrsta, opseg veličine (min i max), oznaka veličine, količina, stanje |
| Booking              | tourist, guide, offering, termin, status, iznosi po stavkama, provizija, rok za odgovor                  |
| Participant          | booking, ime, uzrast, disciplina, nivo, ima svoju opremu, podaci za veličinu                             |
| EquipmentReservation | participant, equipment item, termin (sa vremenom pripreme), stanje pre i posle, fotografije              |
| Payment              | booking, provajder, iznos, depozit, status (authorized, captured, released, refunded)                    |
| Message              | booking, pošiljalac, tekst, vreme                                                                        |
| Review               | booking (jedna), ocena 1–5, tekst, odgovor vodiča                                                        |
| DamageReport         | equipment reservation, opis, fotografije, iznos, odluka admina                                           |

## Tehnologija, bezbednost i privatnost

Stek je izabran tako da žiri može da pokrene projekat jednom komandom i da rešenje može da raste.

**Stek:**

- Next.js (App Router) i TypeScript, Tailwind CSS
- Prisma; SQLite u razvoju (bez instalacije baze), PostgreSQL u produkciji samo promenom konfiguracije
- Auth.js sa ulogama (tourist, guide, admin)
- Plaćanje: Stripe u test modu, sa zadržavanjem iznosa bez naplate (manual capture) za depozit i za rezervaciju dok vodič ne prihvati
- Plaćanje ide kroz interfejs PaymentProvider. Stripe ne radi za firme registrovane u Srbiji, pa se u produkciji menja e-commerce uslugom domaće banke bez promene ostatka koda.
- Otpremanje slika lokalno u razvoju, iza interfejsa koji se kasnije menja S3 kompatibilnim skladištem
- Testovi za logiku cena, dostupnosti opreme i statuse rezervacije

**Odgovoran rad sa podacima:**

- Prikupljamo samo ono što je potrebno. Za decu samo ime i uzrast, bez datuma rođenja i fotografija dece.
- Lozinke samo kao heš; tajne samo u .env (u repozitorijum ide .env.example).
- Podaci o karticama se nikad ne čuvaju u aplikaciji, samo kod provajdera.
- Kontrola pristupa na serveru za svaku akciju: vodič vidi samo svoje rezervacije, turista samo svoje.
- Tačna lokacija sastanka i spotova vidljiva je tek posle potvrđene rezervacije, i to samo tom turisti.
- Kontakt ide kroz poruke u aplikaciji. E-mail se ne prikazuje drugoj strani; telefon turiste vidi samo vodič koji je prihvatio njegov zahtev (server ga ne šalje za druge statuse).
- Stranica Privatnost sa objašnjenjem koji se podaci čuvaju i zašto, i mogućnošć brisanja naloga.

**Spremno za rast:** više gradova i valuta, vremenska zona po gradu, prevodi kroz i18n, cene i stope u konfiguraciji.

## Demo podaci, demo scenario i merilo uspeha

Demo podaci pune bazu tako da se ceo scenario ispod može pokazati odmah posle pokretanja.

**Seed podaci:**

- gradovi: Barselona, Lisabon, Berlin, Pariz, Beograd
- 8–10 vodiča raspoređenih po gradovima, svaka disciplina zastupljena (skejt, BMX, trotinet, roleri), različiti jezici i nivoi; jedan vodič čeka proveru
- jedna partnerska radnja u Barseloni sa dečjim rolerima, trotinetima i kacigama u više veličina
- oprema vodiča sa realnim opsezima veličina, uključujući dečje
- termini u narednih 14 dana, nekoliko završenih tura sa recenzijama
- demo nalozi: roditelj (turista), vodič u Barseloni, admin; test lozinke u seed fajlu i README, ne u kodu aplikacije

**Demo scenario za žiri (ceo put od početka do kraja):**

1. Roditelj traži turu u Barseloni za subotu: dete od 11 godina na rolerima (nema opremu, broj 34) i dete od 14 godina na BMX-u (ima svoj bicikl).
2. Rezultati prikazuju samo vodiče sa slobodnim terminom i rolerima u veličini 34 (svojim ili iz partnerske radnje).
3. Roditelj otvara profil, bira turu i snimanje, vidi cenu po stavkama i depozit, plaća test karticom.
4. Vodič se prijavljuje u drugom prozoru, vidi zahtev sa učesnicima i opremom, prihvata ga.
5. Roditelj vidi potvrdu, tačno mesto sastanka i poruku od vodiča.
6. Vodič prolazi ček-listu opreme pre ture, pa posle ture i označava turu završenom.
7. Roditelj ostavlja ocenu; depozit se oslobađa.
8. Vodič vidi zaradu, a admin ažuriran pokazatelj uspeha.

**Glavno merilo uspeha (na admin stranici):** procenat upita koji se završe održanom turom sa ocenom 4,5 ili više, ukupno i po gradu. Pokazuje da postoji vodič za traženi termin, da postoji poverenje (tura se desila) i da je iskustvo vredelo novca. Uz njega se prikazuju broj upita, održanih tura i prihod platforme.

## Pojednostavljenja i plan

Za hakaton svesno pojednostavljujemo ono što ne menja glavni tok, i to piše u README.

**U MVP-u je pojednostavljeno:**

- provera identiteta vodiča je simulirana (otpremanje fajla i ručno odobrenje admina)
- plaćanje je u Stripe test modu; isplata vodičima i radnjama je samo obračun, bez pravog prenosa novca
- poruke se osvežavaju pri učitavanju strane, bez rada u realnom vremenu
- obaveštenja se prikazuju u aplikaciji; e-mail samo kao zapis u konzoli
- oprema platforme od sponzora postoji u modelu podataka, ali bez posebnih ekrana

**Posle MVP-a:** pravi domaći provajder plaćanja, isplate vodičima, mobilna aplikacija, višednevni kampovi i putovanja, oprema od sponzora sa ugovorom za vodiča, partnerstva sa radnjama i hostelima.

**Šta tim predaje žiriju:**

- Aplikacija koja se pokreće sa `npm install`, migracijom, seed-om i `npm run dev`
- README: pokretanje korak po korak, demo nalozi, arhitektura, tehničke odluke, pojednostavljenja, sledeći koraci
- Seed podaci za ceo demo scenario
- Testovi za cene, dostupnost opreme i statuse rezervacije
- Uredan kod sa jasnom strukturom foldera i bez tajni u repozitorijumu
