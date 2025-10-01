import React from 'react';
import { Metadata } from "next";
import Image from 'next/image';
import HeroBgImgsignup from '@/public/images/signup-banner.jpg';

export const metadata: Metadata = {
title: 'Bejelentkezés | Menjatek',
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
         src={HeroBgImgsignup}
         width={1440}
         height={577}
         alt="Hogyan kell játszani"
         />
      <div 
         className="c6z3b clgvu ckfkh cgk3d c2ysc" 
         aria-hidden="true"
         ></div>
   </div>
   
 
  
</section>
<div className="login-wrap">
    <div className="wrapper register">
        {/* <a href="index.html"><span className="icon-close">X</span></a> */}
    
    <h2>Bejelentkezés</h2>
    
    {/* <div className="input-box">
        <span className="icon"></span>
        <input type="text" required />
        <label>Felhasználónév</label>
    </div> */}
    
    <div className="input-box">
        <span className="icon"></span>
        <input type="email" required />
        <label>Email</label>
    </div>
    <div className="input-box">
        <span className="icon"></span>
        <input type="password" required />
        <label>Jelszó</label>
    </div>
    <div className="remember-forgot">
        <label><input type="checkbox" />Emlékezz rám</label>
    </div>
    <button type="submit" className="btn">Bejelentkezés</button>
    <div className="login-register">
      <p>Nincs még fiókod?<a href="/signup" className="register-link"><button className="btn">Regisztráció</button>
        
       </a>
      </p>
     </div>
    </div>
</div>








</>
)
}