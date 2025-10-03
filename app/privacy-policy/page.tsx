import React from 'react';
import { Metadata } from "next";
import Image from 'next/image';
import HeroBgImgPrivacy from '@/public/images/privacy-banner.jpg';

export const metadata: Metadata = {
   title: 'Adatvédelmi szabályzat | Menjatek',
}

export default async function Page() {
   return (
      <>
         {/* Hero */}
         <section className="czjaw ">
            {/* Background image */}
            <div className="cbng2 cgk3d c2ysc c4shy cgjq2 codcr">
               <Image
                  className="c9sso c3j32 cgk3d c2ysc c1zcx cs8sl"
                  src={HeroBgImgPrivacy}
                  width={1440}
                  height={577}
                  alt="Hogyan kell játszani"
               />
               <div
                  className="c6z3b clgvu ckfkh cgk3d c2ysc"
                  aria-hidden="true"
               ></div>
            </div>
            <div className="czd2q czjaw c92f3 cmhb9 c1plj">
               <div className="c1r3i c8lmj ccem0 c09hn">
                  {/* Featured article */}
                  <div className="calbx" data-aos="fade-down">
                     <article>
                        <header>
                           {/* Title and excerpt */}
                           <div className="c7z56 c5ymx privacy-banner">

                              <h1 className="cps50 cyb9k c41dw">
                                 Adatvédelmi szabályzat
                              </h1>

                              <p className=" czz36">Ez az Adatvédelmi szabályzat leírja a Szolgáltatás használata során az Ön adatainak gyűjtésére, felhasználására és közzétételére vonatkozó irányelveinket és eljárásainkat, valamint tájékoztatja Önt az Ön adatvédelmi jogairól és arról, hogy a jogszabályok miként védik Önt.
                              </p>
                              <p className=" czz36">Személyes adatait a Szolgáltatás nyújtása és fejlesztése érdekében használjuk. A Szolgáltatás használatával Ön elfogadja az adatok gyűjtését és felhasználását a jelen Adatvédelmi szabályzatnak megfelelően.
                              </p>
                           </div>
                        </header>
                     </article>
                  </div>
               </div>
            </div>
         </section>
         {/* privacy main */}
         <section>
            <div className="czd2q czjaw c92f3 cmhb9 c1plj">
               <div className="c1r3i  ccem0 ">
                  <div className="privacy-wrap">
                     <h3>
                        Értelmezés és fogalommeghatározások
                     </h3>
                     <h4>
                        Értelmezés
                     </h4>
                     <p>
                        Azoknak a szavaknak, amelyek nagy kezdőbetűvel szerepelnek, az alábbi feltételek szerint meghatározott jelentésük van. Ezek a definíciók ugyanazt a jelentést hordozzák, függetlenül attól, hogy egyes vagy többes számban szerepelnek.
                     </p>
                  </div>

                  <div className="privacy-wrap">
                     <p>
                        <strong>
                           Fogalommeghatározások
                        </strong>
                     </p>
                     <p>
                        A jelen Adatvédelmi szabályzat alkalmazásában:
                     </p>
                     <ul>
                        <li>
                           <strong>
                              Fiók
                           </strong>
                           egyedi fiókot jelent, amelyet Ön számára hoztak létre, hogy hozzáférjen Szolgáltatásunkhoz vagy annak egyes részeihez.
                        </li>
                        <li>
                           <strong>
                              Kapcsolt vállalkozás
                           </strong>
                           olyan szervezetet jelent, amely irányítja, amelyet irányítanak, vagy amely közös irányítás alatt áll egy másik féllel, ahol az „irányítás” legalább 50%-os tulajdonosi részesedést vagy szavazati jogot jelent igazgatók vagy más vezetői testület megválasztására jogosító részvényekben, tőkerészesedésben vagy egyéb értékpapírokban.
                        </li>
                        <li>
                           <strong>
                              Vállalat
                           </strong>
                           (a jelen Megállapodásban „a Vállalat”, „Mi”, „Minket” vagy „Miénk” néven hivatkozva) a Menjatek-re utal.
                        </li>
                        <li>
                           <strong>
                              Sütik
                           </strong>
                           kis fájlok, amelyeket egy weboldal helyez el az Ön számítógépén, mobileszközén vagy bármely más eszközén, és amelyek tartalmazzák az Ön böngészési előzményeinek részleteit az adott weboldalon, többek között.
                        </li>
                        <li>
                           <strong>
                              Ország 
                           </strong>
                               Magyarország
                        </li>
                        <li>
                           <strong>
                              Eszköz
                           </strong>
                           bármely olyan eszközt jelent, amely hozzáfér a Szolgáltatáshoz, például számítógép, mobiltelefon vagy táblagép.
                        </li>
                        <li>
                           <strong>
                              Személyes adat
                           </strong>
                           minden olyan információ, amely egy azonosított vagy azonosítható személyre vonatkozik.
                        </li>
                        <li>
                           <strong>
                              Szolgáltatás
                           </strong>
                           a Weboldalra utal.
                        </li>
                        <li>
                           <strong>
                              Szolgáltató
                           </strong>
                           minden olyan természetes vagy jogi személy, aki a Vállalat nevében adatokat dolgoz fel. Ide tartoznak a Vállalat által megbízott harmadik fél cégek vagy magánszemélyek, akik segítik a Szolgáltatás nyújtását, a Szolgáltatás nevében eljárnak, a Szolgáltatáshoz kapcsolódó szolgáltatásokat nyújtanak, vagy segítik a Vállalatot a Szolgáltatás használatának elemzésében.
                        </li>
                        <li>
                           <strong>
                              Használati adatok
                           </strong>
                           automatikusan gyűjtött adatok, amelyeket a Szolgáltatás használata vagy a Szolgáltatás infrastruktúrája generál (például egy oldal látogatásának időtartama).
                        </li>
                        <li>
                           <strong>
                              Weboldal
                           </strong>
                           a Menjatek-re utal, elérhető a következő címen:
                           <a href="mailto:http://menjatek.com">http://menjatek.com
                           </a>
                        </li>
                        <li>
                           <strong>
                              Ön
                           </strong>
                           az a személy, aki hozzáfér vagy használja a Szolgáltatást, vagy az a cég vagy más jogi személy, amelynek nevében az ilyen személy hozzáfér vagy használja a Szolgáltatást, adott esetben.
                        </li>
                     </ul>
                  </div>
                  <div className="privacy-wrap">
                     <h3>
                        Személyes adatok gyűjtése és felhasználása
                     </h3>
                     <h4>
                        Gyűjtött adatok típusai
                     </h4>
                     <p>
                        <strong>
                           Személyes adatok
                        </strong>
                     </p>
                     <p>
                        Szolgáltatásunk használata során előfordulhat, hogy Öntől bizonyos személyazonosításra alkalmas adatokat kérünk, amelyeket felhasználhatunk az Önnel való kapcsolatfelvételhez vagy azonosításához. Az ilyen adatok többek között a következők lehetnek:
                     </p>
                     <ul>
                        <li>
                           Használati adatok
                        </li>
                     </ul>
                     <p>
                        <strong>
                           Használati adatok
                        </strong>
                     </p>
                     <p>
                        A használati adatokat automatikusan gyűjtjük a Szolgáltatás használata során.
                     </p>
                     <p>
                        A használati adatok tartalmazhatják az Ön eszközének IP-címét (pl. IP-cím), böngésző típusát, böngésző verzióját, a Szolgáltatásunkon meglátogatott oldalakat, a látogatás időpontját és időtartamát, az oldalakon eltöltött időt, egyedi eszközazonosítókat és egyéb diagnosztikai adatokat.
                     </p>
                     <p>
                        Amikor Ön mobil eszközön keresztül vagy azzal éri el a Szolgáltatást, bizonyos információkat automatikusan gyűjthetünk, beleértve, de nem kizárólagosan, a használt mobil eszköz típusát, az Ön mobil eszközének egyedi azonosítóját, a mobil eszköz IP-címét, a mobil operációs rendszert, a használt mobil internetböngésző típusát, egyedi eszközazonosítókat és egyéb diagnosztikai adatokat.
                     </p>
                     <p>
                        Továbbá gyűjthetünk olyan információkat is, amelyeket az Ön böngészője küld, amikor meglátogatja Szolgáltatásunkat, vagy amikor mobil eszközön keresztül éri el a Szolgáltatást.
                     </p>
                     <h4>
                        Követési technológiák és sütik
                     </h4>
                     <p>
                        Sütiket és hasonló követési technológiákat használunk a Szolgáltatásunkon végzett tevékenységek nyomon követésére és bizonyos információk tárolására. A használt követési technológiák közé tartoznak a jelzők, tagek és szkriptek, amelyek információkat gyűjtenek és követnek, valamint javítják és elemzik Szolgáltatásunkat. Az általunk használt technológiák a következők lehetnek:
                     </p>
                     <ul>
                        <li>
                           <strong>
                              Sütik vagy böngésző sütik.
                           </strong>
                           A süti egy kis fájl, amelyet az Ön eszközére helyeznek. Beállíthatja böngészőjét, hogy elutasítsa az összes sütit, vagy jelezze, ha süti érkezik. Azonban, ha nem fogadja el a sütiket, előfordulhat, hogy Szolgáltatásunk egyes részeit nem tudja használni. Hacsak nem állította be böngészőjét úgy, hogy elutasítsa a sütiket, Szolgáltatásunk használhat sütiket.
                        </li>
                        <li>
                           <strong>
                              Webjelzők.
                           </strong>
                           Szolgáltatásunk és e-mailjeink bizonyos részei tartalmazhatnak kis elektronikus fájlokat, úgynevezett webjelzőket (más néven clear gif, pixel tag vagy single-pixel gif), amelyek lehetővé teszik a Vállalat számára például annak megszámlálását, hogy hány felhasználó látogatta meg az adott oldalakat vagy nyitotta meg az e-mailt, valamint egyéb kapcsolódó weboldal-statisztikák (például egy adott szekció népszerűségének rögzítése és a rendszer, illetve szerver integritásának ellenőrzése).
                        </li>
                     </ul>
                     <p>
                        A sütik lehetnek „állandó” vagy „munkamenet” sütik. Az állandó sütik az Ön számítógépén vagy mobileszközén maradnak, amikor Ön offline állapotba kerül, míg a munkamenet sütik törlődnek, amint bezárja a böngészőt. A sütikről többet megtudhat a TermsFeed weboldal cikkében.
                     </p>
                     <p>
                        Az alábbi célokra mind munkamenet, mind állandó sütiket használunk:
                     </p>
                     <p>
                        <strong>
                           Szükséges / elengedhetetlen sütik
                        </strong>
                     </p>
                     <ol>
                        <li>
                           <strong>
                              Típus:
                           </strong>
                           Munkamenet sütik
                        </li>
                        <li>
                           <strong>
                              Kezeli:
                           </strong>
                           Mi
                        </li>
                        <li>
                           <strong>
                              Cél:
                           </strong>
                           Ezek a sütik elengedhetetlenek ahhoz, hogy Ön igénybe vehesse a Weboldalon elérhető szolgáltatásokat, és hogy használni tudja annak egyes funkcióit. Segítenek a felhasználók hitelesítésében és a felhasználói fiókokkal való visszaélések megelőzésében. Ezen sütik nélkül az Ön által kért szolgáltatások nem biztosíthatók, és ezeket a sütiket kizárólag ezen szolgáltatások nyújtására használjuk.
                        </li>
                     </ol>
                     <p>
                        <strong>
                           Sütikre vonatkozó szabályzat / Elfogadási értesítő sütik
                        </strong>
                     </p>
                     <ol>
                        <li>
                           <strong>
                              Típus:
                           </strong>
                           Állandó sütik
                        </li>
                        <li>
                           <strong>
                              Kezeli:
                           </strong>
                           Mi
                        </li>
                        <li>
                           <strong>
                              Cél:
                           </strong>
                           Ezek a sütik azonosítják, hogy a felhasználók elfogadták-e a sütik használatát a Weboldalon.
                        </li>
                     </ol>
                     <p>
                        <strong>
                           Funkcionális sütik
                        </strong>
                     </p>
                     <ol>
                        <li>
                           <strong>
                              Típus:
                           </strong>
                           Állandó sütik
                        </li>
                        <li>
                           <strong>
                              Kezeli:
                           </strong>
                           Mi
                        </li>
                        <li>
                           <strong>
                              Cél:
                           </strong>
                           Ezek a sütik lehetővé teszik számunkra, hogy megjegyezzük az Ön által a Weboldal használata során tett választásokat, például a bejelentkezési adatokat vagy a nyelvi beállításokat. A céljuk, hogy személyesebb élményt nyújtsanak Önnek, és elkerüljék, hogy minden alkalommal újra meg kelljen adnia a beállításait.
                        </li>
                     </ol>
                     <p>
                        A sütik használatával és az Ön választási lehetőségeivel kapcsolatban további információkat a Sütikre vonatkozó szabályzatunkban vagy az Adatvédelmi szabályzat Sütik szakaszában talál.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Személyes adatok felhasználása
                     </h4>
                     <p>
                        A Vállalat a Személyes adatokat az alábbi célokra használhatja fel:
                     </p>
                     <ul>
                        <li>
                           <strong>
                              Szolgáltatásunk nyújtása és fenntartása
                           </strong>
                           beleértve a Szolgáltatás használatának nyomon követését is.
                        </li>
                        <li>
                           <strong>
                              Fiókja kezelése:
                           </strong>
                           az Ön regisztrációjának kezelése a Szolgáltatás felhasználójaként. Az Ön által megadott Személyes adatok lehetővé teszik, hogy hozzáférjen a Szolgáltatás különböző funkcióihoz, amelyek regisztrált felhasználóként elérhetők Önnek.
                        </li>
                        <li>
                           <strong>
                              Szerződés teljesítése érdekében:
                           </strong>
                           a termékek, áruk vagy szolgáltatások megvásárlására vonatkozó szerződés fejlesztése, teljesítése és végrehajtása, vagy bármely más szerződés, amelyet a Szolgáltatáson keresztül kötött velünk.
                        </li>
                        <li>
                           <strong>
                              Kapcsolatfelvétel Önnel:
                           </strong>
                           Kapcsolatfelvétel e-mailben, telefonhívással, SMS-ben vagy más elektronikus kommunikációs formában, például mobilalkalmazás push értesítésein keresztül, a Szolgáltatás funkcióival, termékeivel vagy szerződött szolgáltatásaival kapcsolatos frissítésekről vagy tájékoztató közleményekről, beleértve a biztonsági frissítéseket, ha az szükséges vagy ésszerű.
                        </li>
                        <li>
                           <strong>
                              Tájékoztatás nyújtása:
                           </strong>
                           hírek, különleges ajánlatok és általános információk küldése más olyan termékekről, szolgáltatásokról és eseményekről, amelyeket kínálunk, és amelyek hasonlóak azokhoz, amelyeket Ön már megvásárolt vagy érdeklődött irántuk, kivéve, ha Ön úgy döntött, hogy nem kíván ilyen információkat kapni.
                        </li>
                        <li>
                           <strong>
                              Kéréseinek kezelése:
                           </strong>
                           Az Ön hozzánk intézett kéréseinek kezelése.
                        </li>
                        <li>
                           <strong>
                              Üzleti átruházások esetén:
                           </strong>
                           Az Ön adatait felhasználhatjuk egyesülés, elidegenítés, átszervezés, átalakítás, felszámolás vagy más, a Vállalat eszközeinek részbeni vagy teljes eladásával kapcsolatos ügylet értékelésére vagy lebonyolítására, amely során a Szolgáltatás felhasználóinak Személyes adatai is az átruházott eszközök közé tartozhatnak.
                        </li>
                        <li>
                           <strong>
                              Egyéb célokra:
                           </strong>
                           Az Ön adatait egyéb célokra is felhasználhatjuk, például adatelemzésre, használati trendek azonosítására, promóciós kampányaink hatékonyságának meghatározására, valamint Szolgáltatásunk, termékeink, szolgáltatásaink, marketingünk és az Ön élményének értékelésére és fejlesztésére.
                        </li>
                     </ul>
                     <p>
                        Személyes adatait az alábbi esetekben oszthatjuk meg:
                     </p>
                     <ul>
                        <li>
                           <strong>
                              Szolgáltatókkal:
                           </strong>
                           Személyes adatait megoszthatjuk Szolgáltatókkal a Szolgáltatás használatának nyomon követése és elemzése, valamint kapcsolatfelvétel céljából.
                        </li>
                        <li>
                           <strong>
                              Üzleti átruházások esetén:
                           </strong>
                           Személyes adatait megoszthatjuk vagy átruházhatjuk egyesülés, a Vállalat eszközeinek eladása, finanszírozás vagy üzletágunk részbeni vagy teljes felvásárlása során vagy azzal kapcsolatos tárgyalások során.
                        </li>
                        <li>
                           <strong>
                              Kapcsolt vállalkozásokkal:
                           </strong>
                           Személyes adatait megoszthatjuk kapcsolt vállalkozásainkkal, ebben az esetben megköveteljük, hogy ezek a kapcsolt vállalkozások tiszteletben tartsák a jelen Adatvédelmi szabályzatot. Kapcsolt vállalkozásaink közé tartozik anyavállalatunk, valamint bármely más leányvállalat, közös vállalat vagy más olyan vállalat, amelyet mi irányítunk, vagy amely közös irányítás alatt áll velünk.
                        </li>
                        <li>
                           <strong>
                              Üzleti partnerekkel:
                           </strong>
                           Személyes adatait megoszthatjuk üzleti partnereinkkel, hogy bizonyos termékeket, szolgáltatásokat vagy promóciókat kínáljunk Önnek.
                        </li>
                        <li>
                           <strong>
                              Más felhasználókkal:
                           </strong>
                           Amikor Ön személyes adatokat oszt meg vagy más módon interakcióba lép a nyilvános területeken más felhasználókkal, ezek az információk minden felhasználó számára láthatóvá válhatnak, és nyilvánosan terjeszthetők.
                        </li>
                        <li>
                           <strong>
                              Az Ön hozzájárulásával:
                           </strong>
                           Személyes adatait bármely más célból is nyilvánosságra hozhatjuk az Ön hozzájárulásával.
                        </li>
                     </ul>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Személyes adatok megőrzése
                     </h4>
                     <p>
                        A Vállalat csak addig őrzi meg az Ön Személyes adatait, ameddig az a jelen Adatvédelmi szabályzatban meghatározott célokhoz szükséges. Személyes adatait addig őrizzük és használjuk, ameddig az jogi kötelezettségeink teljesítéséhez (például, ha jogszabály kötelez minket az adatok megőrzésére), viták rendezéséhez és jogi megállapodásaink, szabályzataink érvényesítéséhez szükséges.
                     </p>
                     <p>
                        A Vállalat a Használati adatokat is megőrzi belső elemzési célokra. A Használati adatokat általában rövidebb ideig őrizzük meg, kivéve, ha ezek az adatok a Szolgáltatás biztonságának megerősítésére vagy működésének javítására szolgálnak, vagy ha jogszabály kötelez minket ezen adatok hosszabb ideig történő megőrzésére.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Személyes adatok továbbítása
                     </h4>
                     <p>
                        Az Ön adatait, beleértve a Személyes adatokat is, a Vállalat működési irodáiban és minden más olyan helyen dolgozzák fel, ahol az adatfeldolgozásban részt vevő felek találhatók. Ez azt jelenti, hogy ezek az információk áthelyezhetők – és tárolhatók – az Ön államán, tartományán, országán vagy más joghatóságán kívül található számítógépeken, ahol az adatvédelmi jogszabályok eltérhetnek az Ön joghatóságától.
                     </p>
                     <p>
                        Az Adatvédelmi szabályzat elfogadása és az adatok megadása egyet jelent azzal, hogy Ön hozzájárul az ilyen adattovábbításhoz.
                     </p>
                     <p>
                        A Vállalat minden ésszerűen elvárható lépést megtesz annak érdekében, hogy az Ön adatait biztonságosan és a jelen Adatvédelmi szabályzatnak megfelelően kezelje, és Személyes adatait csak akkor továbbítja olyan szervezethez vagy országba, ha megfelelő ellenőrzések vannak érvényben, beleértve az Ön adatainak és egyéb személyes információinak biztonságát.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Személyes adatok törlése
                     </h4>
                     <p>
                        Önnek joga van törölni vagy kérni, hogy segítsünk a rólunk gyűjtött Személyes adatok törlésében.
                     </p>
                     <p>
                        Szolgáltatásunk lehetőséget adhat arra, hogy bizonyos információkat töröljön magáról a Szolgáltatáson belül.
                     </p>
                     <p>
                        Ön bármikor frissítheti, módosíthatja vagy törölheti adatait, ha bejelentkezik a Fiókjába (ha van ilyen), és felkeresi a fiókbeállítások szekciót, ahol kezelheti személyes adatait. Felveheti velünk a kapcsolatot is, hogy hozzáférést, helyesbítést vagy törlést kérjen az Ön által megadott személyes adatokhoz.
                     </p>
                     <p>
                        Felhívjuk figyelmét, hogy bizonyos információkat jogi kötelezettség vagy jogalap esetén meg kell őriznünk.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h3>
                        Személyes adatok közzététele
                     </h3>
                     <h4>
                        Üzleti tranzakciók
                     </h4>
                     <p>
                        Ha a Vállalat egyesülésben, felvásárlásban vagy eszközértékesítésben vesz részt, az Ön Személyes adatai átadásra kerülhetnek. Értesítést adunk, mielőtt az Ön Személyes adatai átadásra kerülnek, és más Adatvédelmi szabályzat hatálya alá esnek.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Jogérvényesítés
                     </h4>
                     <p>
                        Bizonyos körülmények között a Vállalat köteles lehet nyilvánosságra hozni az Ön Személyes adatait, ha azt jogszabály írja elő, vagy ha azt hatóság (pl. bíróság vagy kormányzati szerv) kéri.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Egyéb jogi követelmények
                     </h4>
                     <p>
                        A Vállalat jóhiszeműen nyilvánosságra hozhatja az Ön Személyes adatait, ha úgy véli, hogy az alábbiak szükségesek:
                     </p>
                     <ul>
                        <li>
                           Jogi kötelezettség teljesítése
                        </li>
                        <li>
                           A Vállalat jogainak vagy tulajdonának védelme és megóvása
                        </li>
                        <li>
                           A Szolgáltatással kapcsolatos esetleges jogsértések megelőzése vagy kivizsgálása
                        </li>
                        <li>
                           A Szolgáltatás felhasználóinak vagy a nyilvánosság személyes biztonságának védelme
                        </li>
                        <li>
                           Jogi felelősség elleni védelem
                        </li>
                     </ul>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Személyes adatok biztonsága
                     </h4>
                     <p>
                        Személyes adatainak biztonsága fontos számunkra, de ne feledje, hogy az interneten történő adatátvitel vagy az elektronikus tárolás egyik módja sem 100%-ban biztonságos. Bár mindent megteszünk annak érdekében, hogy kereskedelmileg elfogadható eszközöket alkalmazzunk az Ön Személyes adatainak védelme érdekében, nem tudjuk garantálni azok teljes biztonságát.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Gyermekek adatainak védelme
                     </h4>
                     <p>
                        Szolgáltatásunk nem szól 13 év alattiakhoz. Nem gyűjtünk tudatosan személyazonosításra alkalmas adatokat 13 év alattiaktól. Ha Ön szülő vagy gyám, és tudomására jut, hogy gyermeke személyes adatokat adott meg nekünk, kérjük, vegye fel velünk a kapcsolatot. Ha tudomásunkra jut, hogy 13 év alattiaktól szülői hozzájárulás nélkül gyűjtöttünk személyes adatokat, megtesszük a szükséges lépéseket ezen adatok szervereinkről való eltávolítására.
                     </p>
                     <p>
                        Ha az Ön országában a hozzájárulás jogalapként szükséges az adatok feldolgozásához, és ehhez szülői hozzájárulás szükséges, előfordulhat, hogy a szülő hozzájárulását kérjük, mielőtt adatokat gyűjtünk és használunk.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Más weboldalakra mutató hivatkozások
                     </h4>
                     <p>
                        Szolgáltatásunk tartalmazhat más, általunk nem üzemeltetett weboldalakra mutató hivatkozásokat. Ha Ön egy harmadik fél hivatkozására kattint, az adott fél weboldalára kerül át. Javasoljuk, hogy minden meglátogatott weboldal Adatvédelmi szabályzatát olvassa el.
                     </p>
                     <p>
                        Nem vállalunk felelősséget és nem ellenőrizzük harmadik felek weboldalainak vagy szolgáltatásainak tartalmát, adatvédelmi szabályzatait vagy gyakorlatait.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Az Adatvédelmi szabályzat módosításai
                     </h4>
                     <p>
                        Időről időre frissíthetjük Adatvédelmi szabályzatunkat. Az esetleges változásokról ezen az oldalon tesszük közzé az új Adatvédelmi szabályzatot.
                     </p>
                     <p>
                        E-mailben és/vagy Szolgáltatásunkon elhelyezett jól látható értesítéssel tájékoztatjuk Önt a változás hatálybalépése előtt, és frissítjük a „Legutóbb frissítve” dátumot az Adatvédelmi szabályzat tetején.
                     </p>
                     <p>
                        Javasoljuk, hogy rendszeresen tekintse át ezt az Adatvédelmi szabályzatot a változások miatt. A módosítások akkor lépnek hatályba, amikor ezen az oldalon közzétesszük őket.
                     </p>
                  </div>
                  <div className="privacy-wrap">
                     <h4>
                        Kapcsolatfelvétel
                     </h4>
                     <p>
                        Ha bármilyen kérdése van az Adatvédelmi szabályzattal kapcsolatban, az alábbi módon léphet velünk kapcsolatba:
                     </p>
                     <ul>
                        <li>
                           <strong>
                              E-mailben:
                           </strong>
                           <a href="mailto:info@menjatek.com"> info@menjatek.com</a>
                        </li>
                     </ul>
                  </div>
               </div>





            </div>
         </ section>
      </>
   )
}