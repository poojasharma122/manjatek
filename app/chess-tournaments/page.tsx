import React from 'react';
import { Metadata } from "next";
import Image from 'next/image';
import HeroBgImgtour from '@/public/images/tournaments-banner.jpg';
import WhyIcon1 from '@/public/images/chess-type.png';
import WhyIcon2 from '@/public/images/chess-type1.png';
import WhyIcon3 from '@/public/images/chess-type2.png';
import WhyIcon4 from '@/public/images/chess-type3.png';
import WhyIcon5 from '@/public/images/chess-type4.png';

import RelatedPost3 from '@/public/images/related-post-03.jpg';
import RelatedPost4 from '@/public/images/related-post-04.jpg';
import RelatedPost5 from '@/public/images/related-post-05.jpg';

import BetplayLogo from '@/public/images/betplays-logo.jpg';
import IviBet from '@/public/images/Ivibet.webp';
import TonyBet from '@/public/images/tonybet.png';
import VegaSino from '@/public/images/vegasino-logo.webp';
import LegiAno from '@/public/images/Legiano-logo.webp';
import LibraBet from '@/public/images/librabet-logo.png';
import CasHed from '@/public/images/Cashed.svg';
import TwBet from '@/public/images/20bett.webp';
import EightSport from '@/public/images/888sport.png';


export const metadata: Metadata = {
title: 'Sakkversenyek | Menjatek',
}
export default async function Page() {
return (
<>
{/* Hero */}
<div className="desktop-view">

<section className="czjaw">
   {/* Background image */}
   <div className="cbng2 cgk3d c2ysc c4shy cgjq2 codcr">
      <Image
         className="c9sso c3j32 cgk3d c2ysc c1zcx cs8sl"
         src={HeroBgImgtour}
         width={1440}
         height={577}
         alt="Hogyan játssz"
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
                  <div className="c7z56 c5ymx">
                        <h1 className="cps50 cyb9k c41dw">
                           Csatlakozz az izgalomhoz: Menjatek Sakkversenyek
                        </h1>
                     <p className="text-gray-600 c0atf czz36">Izgalmas online sakkversenyeket keresel? A Menjatek versenyképes platformot kínál minden szintű sakkozónak. Legyél akár kezdő, akár tapasztalt nagymester, sakkversenyeink tökéletes lehetőséget nyújtanak stratégiáid tesztelésére és díjakért való versengésre.
                     </p>
                     <p  className="text-gray-600 c0atf czz36">
                     Regisztrálj és kezdj el játszani!
                     </p>
                     <a href="/signup" className="signup-btn">Regisztráció</a>
                  </div>
               </header>
            </article>
         </div>
      </div>
   </div>
</section>
{/* Why Play */}

<section>
   <div className="czd2q c92f3 cmhb9 c1plj">
      <div className="c1r3i ccem0">
      <div className="c5okk" data-aos="fade-down" data-aos-delay="200">
      <h4 className="cps50 cyb9k cm36t">Miért játssz a Menjatekon?</h4>
         <div className="why-play">
            <div className="why-wrap">
               <div className="why-img cyb9k">
                  <figure>
                     <Image
                        src={WhyIcon1}
                        width={65}
                        height={65}
                        alt='Kapcsolódó bejegyzés 03'
                        />
                  </figure>
               </div>
               <div className="why-text">
                  <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                     Változatos
                     formátumok
                  </h3>
                  <div className="cvshg ceng1">
                     <p>
                        Vegyél részt különböző sakkformátumokban, beleértve a villámsakkot, rapidot és klasszikus játékokat, svájci, kieséses és körmérkőzéses struktúrákkal.
                     </p>
                  </div>
               </div>
            </div>


            <div className="why-wrap">
               <div className="why-img cyb9k">
                  <figure>
                     <Image
                        src={WhyIcon2}
                        width={65}
                        height={65}
                        alt='Kapcsolódó bejegyzés 03'
                        />
                  </figure>
               </div>
               <div className="why-text">
                  <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                  Díjak
                  </h3>
                  <div className="cvshg ceng1">
                     <p>
                     Online sakkversenyeinken jutalmak, exkluzív tagságok és még sok más vár rád, hogy minden játszma izgalmas legyen.
                     </p>
                  </div>
               </div>
            </div>

            <div className="why-wrap">
               <div className="why-img cyb9k">
                  <figure>
                     <Image
                        src={WhyIcon3}
                        width={65}
                        height={65}
                        alt='Kapcsolódó bejegyzés 03'
                        />
                  </figure>
               </div>
               <div className="why-text">
                  <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                  Fair Play

                  </h3>
                  <div className="cvshg ceng1">
                     <p>
                     Szigorú csalás elleni intézkedéseket alkalmazunk, hogy minden sakkparti tisztességes és egyenlő feltételek mellett zajljon.
                     </p>
                  </div>
               </div>
            </div>


            <div className="why-wrap">
               <div className="why-img cyb9k">
                  <figure>
                     <Image
                        src={WhyIcon4}
                        width={65}
                        height={65}
                        alt='Kapcsolódó bejegyzés 03'
                        />
                  </figure>
               </div>
               <div className="why-text">
                  <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                  Élő
                  interakció

                  </h3>
                  <div className="cvshg ceng1">
                     <p>
                     Nézz élő sakkversenyeket, elemezd a folyamatban lévő játszmákat, és tanulj a legjobbaktól valós időben.
                     </p>
                  </div>
               </div>
            </div>

            <div className="why-wrap">
               <div className="why-img cyb9k">
                  <figure>
                     <Image
                        src={WhyIcon5}
                        width={65}
                        height={65}
                        alt='Kapcsolódó bejegyzés 03'
                        />
                  </figure>
               </div>
               <div className="why-text">
                  <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                  Közösség

                  </h3>
                  <div className="cvshg ceng1">
                     <p>
                     Kapcsolódj más sakkszeretőkhöz, ossz meg stratégiákat, és fejleszd játékod egy élénk online sakk-közösségben.
                     </p>
                  </div>
               </div>
            </div>

         </div>
     </div>
      </div>
   </div>
</section>

<section>
   <div className="czd2q c92f3 cmhb9 c1plj get-started">
      <div className="c1r3i ccem0">
         <h4 className="cps50 cyb9k cm36t">Kezdd el</h4>
         <div className="clyfp cdxx5 cszww c5v0a c74as" data-aos-id-featposts="">
            <article 
               className="czjaw cl6gq ccqhl c4bes cof2i" 
               data-aos="fade-up" 
               data-aos-anchor="[data-aos-id-featposts]" 
               data-aos-delay="100"
               >
               <figure>
                  <Image
                     className='cq9nz c9sso cez35 c3f8f ceo83 cgk3d cqlpw c2ysc c1zcx cs8sl'
                     src={RelatedPost3}
                     width={258}
                     height={154}
                     alt='Kapcsolódó bejegyzés 03'
                     />
                  <div className="bg-teal-500 c7n3t cez35 cvdb7 ceo83 cgk3d cqlpw c2ysc" aria-hidden="true"></div>
               </figure>
               <div className="text-white czjaw c54sb c1zcx cnc7y">
                  <header className="">
                     <div className="csz0f">
                        <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                           Regisztrálj vagy jelentkezz be
                        </h3>
                     </div>
                  </header>
                  <footer>
                     <div className="cvshg ceng1">
                        <p>Hozd létre a fiókodat, ha új vagy.</p>
                     </div>
                  </footer>
               </div>
            </article>
            <article 
               className="czjaw cl6gq ccqhl c4bes cof2i" 
               data-aos="fade-up" 
               data-aos-anchor="[data-aos-id-featposts]" 
               data-aos-delay="200"
               >
               <figure>
                  <Image
                     className='cq9nz c9sso cez35 c3f8f ceo83 cgk3d cqlpw c2ysc c1zcx cs8sl'
                     src={RelatedPost4}
                     width={258}
                     height={154}
                     alt='Kapcsolódó bejegyzés 04'
                     />
                  <div className="bg-purple-500 c7n3t cez35 cvdb7 ceo83 cgk3d cqlpw c2ysc" aria-hidden="true"></div>
               </figure>
               <div className="text-white czjaw c54sb c1zcx cnc7y">
                  <header className="">
                     <div className="csz0f">
                        <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                           Böngéssz a versenyek között
                        </h3>
                     </div>
                  </header>
                  <footer>
                     <div className="cvshg ceng1">
                        <p>Nézd meg Versenyeink oldalát a közelgő eseményekért.</p>
                     </div>
                  </footer>
               </div>
            </article>
            <article 
               className="czjaw cl6gq ccqhl c4bes cof2i" 
               data-aos="fade-up" 
               data-aos-anchor="[data-aos-id-featposts]" 
               data-aos-delay="300"
               >
               <figure>
                  <Image
                     className='cq9nz c9sso cez35 c3f8f ceo83 cgk3d cqlpw c2ysc c1zcx cs8sl'
                     src={RelatedPost5}
                     width={258}
                     height={154}
                     alt='Kapcsolódó bejegyzés 05'
                     />
                  <div className="bg-indigo-500 c7n3t cez35 cvdb7 ceo83 cgk3d cqlpw c2ysc" aria-hidden="true"></div>
               </figure>
               <div className="text-white czjaw c54sb c1zcx cnc7y">
                  <header className="">
                     <div className="csz0f">
                        <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                           Versenyezz és nyerj
                        </h3>
                     </div>
                  </header>
                  <footer>
                     <div className="cvshg ceng1">
                        <p>Hozd ki magadból a legtöbbet, és mássz fel a Menjatek ranglistáján!</p>
                     </div>
                  </footer>
               </div>
            </article>
         </div>
      </div>
   </div>
</section>
{/* Posts list */}
<section>
   <div className="czd2q c92f3 cmhb9 c1plj how-to-play">
      <div className="cdoe6 ccem0">
         <div className="c13rv cfcoc">
            {/* Main content */}
            <div className="c5okk" data-aos="fade-down" data-aos-delay="200">
               <h4 className="cps50 csrqa cm36t">Hogyan vegyél részt versenyeken a Menjatekon</h4>
               <div className="text-gray-600 c0atf c2h4q cy5hl">
                  <p>
                     A Menjatekon való részvétel egyszerű és szórakoztató! Kövesd az alábbi lépéseket, hogy csatlakozz és versenyezz:
                  </p>
               </div>
               <div className="clyfp cn6x8 c8eth ch9c5 crcpd c74as">
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Fiók létrehozása vagy bejelentkezés</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Új felhasználók :</strong> Ha új vagy a Menjatekon, kezdd a regisztrációval. Kattints a <strong>Regisztráció</strong> gombra az oldal jobb felső sarkában, és töltsd ki az adataidat.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Visszatérő felhasználók :</strong> Ha már van fiókod, egyszerűen jelentkezz be a belépési adataiddal.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Verseny keresése</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Versenyek böngészése :</strong> Látogass el a Versenyek oldalra a Menjatekon, hogy lásd az elérhető versenyeket.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong> Szűrés és rendezés :</strong> Használd a szűrőket, hogy megtaláld a neked megfelelő versenyeket, például villámsakk, rapid vagy klasszikus formátumokat. Rendezhetsz kezdési idő, díjalap vagy tudásszint szerint is.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong> Kiemelt versenyek :</strong> Nézd meg az oldal tetején található kiemelt versenyeket az izgalmas és népszerű eseményekért.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Csatlakozás egy versenyhez</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Verseny kiválasztása :</strong> Kattints egy versenykártyára a részletek megtekintéséhez.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Verseny információk áttekintése :</strong> Olvasd el a verseny összefoglalóját, szabályait, menetrendjét és egyéb részleteit.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Regisztráció :</strong> Kattints a <strong>Csatlakozás a versenyhez</strong> gombra. Ha van nevezési díj, a rendszer végigvezet a fizetési folyamaton.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Visszaigazolás :</strong> A regisztráció után visszaigazoló e-mailt kapsz, és a verseny megjelenik a Saját versenyeim oldalon.
                     </p>
                  </article>
                  <article  className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Felkészülés a versenyre</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Menetrend ellenőrzése :</strong> Nézd át a verseny menetrendjét, és állíts be emlékeztetőt a játszmáid kezdési időpontjára.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Gyakorlás :</strong> Fejleszd tudásod gyakorló játszmákkal vagy feladványok megoldásával a Menjatekon.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">A mérkőzések lejátszása</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Értesítések :</strong> Értesítést kapsz, amikor a mérkőzésed hamarosan kezdődik.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Csatlakozás a játszmához :</strong> Amikor eljön az idő, menj a verseny oldalára a Menjatekon, és kattints a <strong>Játék indítása</strong> gombra.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Játékfelület :</strong> A játszma az interaktív sakktáblán indul el. Ügyelj arra, hogy betartsd az időkorlátokat, hogy elkerüld az időtúllépés miatti vereséget.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Lépések beküldése :</strong> Lépj a bábukkal és a mezőkre kattintva. A lépéseid automatikusan beküldésre kerülnek, és az óra az ellenfeledhez vált.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Fordulók között</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Ranglista megtekintése :</strong> Minden forduló után ellenőrizd a helyezésed a verseny ranglistáján.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Más játszmák nézése :</strong> Amíg a következő fordulóra vársz, nézheted a folyamatban lévő játszmákat.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">A versenyek lezárása</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Végső eredmények :</strong> A verseny végén megjelennek a végső eredmények. A díjakat ezek alapján osztjuk ki.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Díj átvétele :</strong> Ha nyertél, e-mailben vagy a Menjatek profilodon keresztül kapsz útmutatást a díj átvételéhez.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Verseny után</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Játszmák elemzése :</strong> Elemezd a játszmáidat a beépített játszmaelemző eszközünkkel a Menjatekon, hogy tanulj a hibáidból és fejlődj.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Visszajelzés és értékelés :</strong> Fontos számunkra a véleményed! Kérjük, értékeld a versenyt, és írj visszajelzést, hogy javíthassuk a jövőbeli eseményeket.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Fontos tippek</h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Légy pontos :</strong> Gondoskodj róla, hogy minden forduló tervezett kezdési időpontjára készen állj.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Fair Play :</strong> A Menjatek szigorúan betartatja a fair play szabályait. Bármilyen csalás kizárást és jövőbeli versenyektől való eltiltást von maga után.
                     </p>
                     <p className="text-gray-600 c0atf ">
                        <strong>Maradj kapcsolatban :</strong> Gondoskodj stabil internetkapcsolatról a mérkőzéseid alatt, hogy elkerüld a kapcsolat megszakadása miatti vereséget.
                     </p>
                  </article>
                  <article className="c54sb strng cnc7y ">
                     <header>
                        <h3 className="cps50 csrqa cadh6">Segítségre van szükséged?
                        </h3>
                     </header>
                     <p className="text-gray-600 c0atf ">
                        <strong>Támogatás :</strong> Ha bármilyen kérdésed van, vagy problémába ütközöl a verseny során, látogass el a Támogatás oldalunkra, vagy vedd fel velünk a kapcsolatot e-mailben: 
                        <a href="mailto:info@menjatek.com
                           "> info@menjatek.com.
                        </a>
                     </p>
                  </article>
               </div>
               {/* Call to Action Article */}
               <div className="cszww c5v0a c74as mert competing-bx">
                  <article className="cj3dx ch76r c54sb c6zr7 cnc7y cdt9h">
                     <header>
                        <h3 className="cps50 ccipq cadh6">
                           <a href="javascript:void(0)">Kezdj el versenyezni még ma!</a>
                        </h3>
                     </header>
                     <div className="text-gray-600 c0atf c2h4q competing-txt">
                        <p>
                           Készen állsz a kihívásra? Regisztrálj a Menjatekon, és vegyél részt online sakkversenyeinken még ma! Izgalmas formátumokkal, fair play-jel és támogató közösséggel a Menjatek a versenysakk végső célállomása. Ha segítségre van szükséged, írj nekünk: <br /> <a href="mailto:info@menjatek.com">info@menjatek.com. </a>
                        </p>
                     </div>
                  </article>
               </div>
            </div>
         </div>
      </div>
   </div>
</section>
</div>

<div className="mobile-view-design entertainment">
   <section className="mobile-view">
      <div className="container cst">
         <div className="bg-back">
            <h2 className="text-center pt-4">
            Legjobb sportfogadási oldalak Kanadában
            </h2>
        
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://go.aff.betplays.com/hrmfovzp?campaign_id=21342" target="_blank">
                     
                     
                     {/* <img src="img/bet-play.svg" alt=""> */}

                     <Image src={BetplayLogo} className='bet-logos' alt='bet1'/>
                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.9</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://go.aff.betplays.com/hrmfovzp?campaign_id=21342" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>2000$ bónusz + 200$ ingyenes fogadás</p>
                     </a>
                     <div className="awesome">
                        <a href="https://go.aff.betplays.com/hrmfovzp?campaign_id=21342" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
         
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://top.aglobally.com/redirect.aspx?pid=46684&bid=1478&lpid=51" target="_blank">                    
                      <Image src={IviBet} className='bet-logos' alt='bet2'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.9</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://top.aglobally.com/redirect.aspx?pid=46684&bid=1478&lpid=51" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 230$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://top.aglobally.com/redirect.aspx?pid=46684&bid=1478&lpid=51" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
           
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://media.affiliatestonybet.com/redirect.aspx?pid=172317&bid=1986&redirectURL=https://tonybet.com/" target="_blank">
                     <Image src={TonyBet} className='bet-logos' alt='bet3'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.8</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://media.affiliatestonybet.com/redirect.aspx?pid=172317&bid=1986&redirectURL=https://tonybet.com/" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>100% akár 350$-ig</p>
                     </a>
                     <div className="awesome">
                        <a href="https://media.affiliatestonybet.com/redirect.aspx?pid=172317&bid=1986&redirectURL=https://tonybet.com/" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
         
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://vgso.servclick1move.com/?mid=175089_1406824" target="_blank">
                     <Image src={VegaSino} className='bet-logos' alt='bet4'/>
                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.8</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://vgso.servclick1move.com/?mid=175089_1406824" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 150$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://vgso.servclick1move.com/?mid=175089_1406824" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
         
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://lgno.servclick1move.com/?mid=110221_1406830" target="_blank">
                     <Image src={LegiAno} className='bet-logos' alt='bet5'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.7</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://lgno.servclick1move.com/?mid=110221_1406830" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 150$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://lgno.servclick1move.com/?mid=110221_1406830" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
        
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://lrb.servclick1move.com/?mid=72961_1406836" target="_blank">
                     <Image src={LibraBet} className='bet-logos' alt='bet6'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.7</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://lrb.servclick1move.com/?mid=72961_1406836" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 150$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://lrb.servclick1move.com/?mid=72961_1406836" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
           
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://cshd.servclick1move.com/?mid=144521_1406837" target="_blank">
                     <Image src={CasHed} className='bet-logos' alt='bet7'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.6</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://cshd.servclick1move.com/?mid=144521_1406837" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 150$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://cshd.servclick1move.com/?mid=144521_1406837" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
        
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://mu.fastmui.com/redirect.aspx?pid=347246&bid=1971&lpid=570" target="_blank">
                     <Image src={TwBet} className='bet-logos' alt='bet8'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.6</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://mu.fastmui.com/redirect.aspx?pid=347246&bid=1971&lpid=570" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 150$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://mu.fastmui.com/redirect.aspx?pid=347246&bid=1971&lpid=570" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
      
            <div className="warapper">
               <div className="main_box">
                  <div className="beting_logo">
                     <a href="https://ic.aff-handler.com/C/48132?sr=2013793" target="_blank">
                     <Image src={EightSport} className='bet-logos' alt='bet9'/>

                     </a>
                     <div className="mycel">
                        <div className="mycelonw">
                           <div className="rate notpad">
                              <p>Szavazatok
                                 (725)
                              </p>
                           </div>
                        </div>
                        <div className="myceltwo">
                           <div className="rate ">
                              <p className="rating-text"><span>
                                 Értékelés
                                 </span> <b>9.5</b>
                              </p>
                              <p></p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="one_o">
                     <a href="https://ic.aff-handler.com/C/48132?sr=2013793" target="_blank">
                        <h6 className="heading_main">
                           Üdvözlő bónusz 
                        </h6>
                        <p>Akár 250$ üdvözlő bónusz</p>
                     </a>
                     <div className="awesome">
                        <a href="https://ic.aff-handler.com/C/48132?sr=2013793" target="_blank">
                        Regisztráció</a>
                     </div>
                  </div>
               </div>
            </div>
        
            <div className="text_auality">
               <div className="container">
                  <p>
                  A Menjatekon részletes értékeléseket és véleményeket kínálunk a legjobb online sportfogadási oldalakról, hogy összekapcsoljunk a legmegbízhatóbb és legjutalmazóbb sportfogadási szolgáltatókkal. Szakértői elemzéseink lefedik a legfontosabb szempontokat, mint a játékok változatossága, bónuszok, felhasználói visszajelzések és biztonság, így megalapozott döntéseket hozhatsz. A Menjatek a legjobb sportfogadási oldalak forrása Kanadában. Csatlakozz hozzánk, és emeld új szintre sportfogadási élményed!
                  </p>
                
               </div>
            </div>
         </div>
      </div>
   </section>
</div>


</>
)
}