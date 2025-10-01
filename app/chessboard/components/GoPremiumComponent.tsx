import { LiaCrownSolid } from "react-icons/lia";
export default function GoPremiumComponent(){
    return (
      <div
        id="GoPremiumComponent"
        className="h-full w-full bg-white rounded-lg max-w-[760px] py-5"
      >
        <div className="w-full flex justify-center">
          <LiaCrownSolid
            color="#59089b"
            className="w-6 h-6 md:w-8 md:h-8 lg:h-10 lg:w-10"
          />
        </div>
        <div className="w-full text-center text-[22px]">
             Frissíts Prémiumra
        </div>
        <div className="w-full text-center">
             <span>Elérted a korlátot. Kérjük, válassz fizetős csomagjaink közül, hogy folytathasd az asszisztens használatát.</span>
        </div>
      </div>
    );
}