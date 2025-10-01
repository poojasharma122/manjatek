import React from 'react';
import { Metadata } from "next";
import Image from 'next/image';
import HeroBgImg from '@/public/images/hero-bg.jpg';
import RelatedPost3 from '@/public/images/related-post-03.jpg';
import RelatedPost4 from '@/public/images/related-post-04.jpg';
import RelatedPost5 from '@/public/images/related-post-05.jpg';
import RelatedPost6 from '@/public/images/related-post-06.jpg';

export const metadata: Metadata = {
  title: 'Hogyan játssz | Menjatek',
}

export default async function Page() {
  return (
    <>
      {/* Hero */}
      <section className="czjaw">
    
        {/* Background image */}
        <div className="cbng2 cgk3d c2ysc c4shy cgjq2 codcr">
          <Image
            className="c9sso c3j32 cgk3d c2ysc c1zcx cs8sl"
            src={HeroBgImg}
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
                        Hogyan sakkozz a platformunkon
                      </h1>
                  </div>
                </header>
              </article>
            </div>

          </div>
        </div>
        
      </section>

      {/* Featured posts */}
      <section>
        <div className="czd2q c92f3 cmhb9 c1plj">
          <div className="c1r3i ccem0">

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
                      Hozd létre a fiókodat
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                   <p> Kezdd azzal, hogy regisztrálsz az e-mail címeddel, vagy jelentkezz be meglévő fiókoddal.</p>
                   <p> Személyre szabhatod a profilodat és beállíthatod a preferenciáidat.</p>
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
                      Játék keresése
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                      <p><strong>Gyors meccs:</strong> Azonnal találhatsz ellenfelet a saját szinteden a valós idejű párosító rendszerünkkel.</p>
                      <p><strong>Egyedi játék:</strong> Állítsd be a kívánt játékszabályokat (időkontroll, értékszint, stb.), majd hívj meg egy barátot vagy hívj ki egy véletlenszerű játékost.</p>
                      <p><strong>Versenyek:</strong> Csatlakozz folyamatban lévő versenyekhez, hogy strukturált környezetben mérkőzhess meg a világ minden tájáról érkező játékosokkal.</p>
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
                      Tanulj és fejlődj
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                    <p><strong>Interaktív leckék:</strong> Férj hozzá átfogó oktatási könyvtárunkhoz, amely mindent lefed az alapvető szabályoktól a haladó stratégiákig.</p>
                    <p><strong>Feladvány tréner:</strong> Élesítsd a tudásod különböző nehézségű sakkfeladványok megoldásával.</p>
                    <p><strong>AI játékelemzés:</strong> Minden meccs után tekintsd át a játszmádat mesterséges intelligencia által támogatott elemző eszközünkkel. Kapsz betekintést, javaslatokat és részletes visszajelzést a fejlődésedhez.</p>
                    </div>
                  </footer>
                </div>
              </article>

          
              <article 
                className="czjaw cl6gq ccqhl c4bes cof2i" 
                data-aos="fade-up" 
                data-aos-anchor="[data-aos-id-featposts]" 
                data-aos-delay="400"
              >
                <figure>
                  <Image
                  className='cq9nz c9sso cez35 c3f8f ceo83 cgk3d cqlpw c2ysc c1zcx cs8sl'
                  src={RelatedPost6}
                  width={258}
                  height={154}
                  alt='Kapcsolódó bejegyzés 06'
                  />
                  <div className="bg-pink-500 c7n3t cez35 cvdb7 ceo83 cgk3d cqlpw c2ysc" aria-hidden="true"></div>
                </figure>
                <div className="text-white czjaw c54sb c1zcx cnc7y">
                  <header className="">
                    <div className="csz0f">
                      <h3 className="cps50 cci6q cu5hn cwrry csrqa">
                      A játék közben
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                    <p><strong>Húzd meg a lépéseidet:</strong> Játssz kattintással vagy a bábuk húzásával a táblán. A lépéseid ki lesznek emelve, és a lehetséges lépéseket is megmutatjuk, hogy segítsünk eligazodni.</p>
                    <p><strong>Használd a chatet és emojikat:</strong> Kommunikálj az ellenfeleddel a chat funkcióval, vagy küldj barátságos emojikat a játék során.</p>
                    <p><strong>Szüneteltetés és folytatás:</strong> Ha szünetre van szükséged, barátságos meccseken szüneteltetheted a játékot, majd később folytathatod anélkül, hogy elveszítenéd a haladásodat.</p>
                    </div>
                  </footer>
                </div>
              </article>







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
                      Játék utáni lehetőségek
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                    <p><strong>Játszma elemzése:</strong> Közvetlenül a játék után elemezd a teljesítményedet az AI elemzéssel, vagy mentsd el a játszmát későbbi áttekintéshez.</p>
                    <p><strong>Visszavágó vagy új ellenfél:</strong> Hívd ki ellenfeledet visszavágóra, vagy térj vissza a főmenübe, hogy új játékot találj.</p>
                    <p><strong>Oszd meg a játszmádat:</strong> Oszd meg a játszmádat barátaiddal, vagy posztold közvetlenül a közösségi médiára a platformról.</p>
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
                      Fedezz fel további funkciókat
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                      <p><strong>Játékos profilok:</strong> Kövesd a fejlődésed, nézd meg a játszma előzményeidet, és hasonlítsd össze a statisztikáidat más játékosokkal.</p>
                      <p><strong>Megnyitás böngésző:</strong> Tanulmányozd a különböző sakkmegnyitásokat, és nézd meg, hogyan játszották őket a nagymesterek.</p>
                      <p><strong>Csatlakozz klubokhoz:</strong> Legyél tagja sakk kluboknak, vegyél részt klubeseményeken, és ismerkedj hasonló gondolkodású játékosokkal.</p>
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
                      Maradj kapcsolatban
                      </h3>
                    </div>
                  </header>
                  <footer>
                    <div className="cvshg ceng1">
                    <p><strong>Kövesd a legjobb játékosokat:</strong> Nézd élőben a legmagasabb értékelésű játékosok játszmáit, és tanulj a stratégiáikból.</p>
                    <p><strong>Vegyél részt eseményeken:</strong> Nézd meg rendszeresen az eseménynaptárt a közelgő versenyekért és különleges eseményekért.</p>
                  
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
        <div className="czd2q c92f3 cmhb9 c1plj">
          <div className="cdoe6 ccem0">
            <div className="c13rv cfcoc">

              {/* Main content */}
              <div className="c5okk" data-aos="fade-down" data-aos-delay="200">

               {/*
                <h4 className="cps50 cy5hl cm36t">Card-Enhanced Gameplay</h4>

               
                <div className="clyfp cn6x8 c8eth ch9c5 crcpd c74as">

               
                  <article className="c54sb strng cnc7y">
                    <header>
                      <a className="csz0f" href="blog-post.html">
                        <h3 className="cps50 csrqa cadh6">Understanding the Cards</h3>
                      </a>
                    </header>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Card Deck</strong>: Each player has a deck of 10 unique cards, each offering a special ability that can be used during the game.
                    </p>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Card Types</strong>: Cards may offer various effects, such as moving two pieces in one turn, protecting a piece, or even reversing a move.
                    </p>
                  </article>

                 
                  <article className="c54sb strng cnc7y">
                    <header>
                      <a className="csz0f" href="blog-post.html">
                        <h3 className="cps50 csrqa cadh6">How to Use Cards</h3>
                      </a>
                    </header>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Drawing Cards</strong>: Players start with 5 cards and may draw additional cards at certain intervals or under specific conditions.
                    </p>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Playing a Card</strong>: On your turn, you can choose to play a card before or after your regular chess move. Each card can only be used once per game.
                    </p>
                  </article>

                 
                  <article className="c54sb strng cnc7y">
                    <header>
                      <a className="csz0f" href="blog-post.html">
                        <h3 className="cps50 csrqa cadh6">Setting Up a Match</h3>
                      </a>
                    </header>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Classic Mode</strong>: Choose to play traditional chess without any cards for a pure, classic experience.
                    </p>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Card Mode</strong>: Select the card-enhanced mode to play with the additional strategic elements provided by the cards.
                    </p>
                  </article>

             
                  <article className="c54sb strng cnc7y">
                    <header>
                      <a className="csz0f" href="blog-post.html">
                        <h3 className="cps50 csrqa cadh6">During the Game</h3>
                      </a>
                    </header>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Move Your Pieces</strong>: Make your move by selecting a piece and moving it to your desired square.
                    </p>
                    <p className="text-gray-600 c0atf c2h4q">
                      <strong>Use Cards Wisely</strong>: Consider using a card to gain an advantage or counter your opponent’s strategy.
                    </p>
                  </article>

                </div>*/}

                {/* Call to Action Article */}
                <div className="cszww c5v0a c74as mert competing-bx">
                  <article className="cj3dx ch76r c54sb c6zr7 cnc7y cdt9h">
                    <header>
                      <h3 className="cps50 ccipq cadh6">
                        <a href="#0">Készen állsz a játékra?</a>
                      </h3>
                    </header>
                    <div className="text-gray-600 c0atf c2h4q">
                      <p>
                        Most, hogy már ismered az alapokat, itt az idő, hogy próbára tedd a tudásod! Akár a klasszikus játékot kedveled, akár szeretnéd felfedezni a kártyákkal bővített új lehetőségeket, a Menjatek mindenki számára tartogat valamit. Indíts egy meccset, hívj ki barátokat, és élvezd a sakk izgalmas világát egy teljesen új módon.<br />Sok sikert és jó szórakozást!
                      </p>
                    </div>
                  </article>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}