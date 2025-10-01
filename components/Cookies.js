'use client'
import { useState, useEffect } from 'react';

export default function Cookies() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check localStorage for user consent status
    const consentStatus = localStorage.getItem('cookieConsent');
    if (!consentStatus) {
      // Show popup if there's no consent status in localStorage
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <>
      <div className="cookies-wrap">
        <div className="wrapper">
          <header>
            <h2>Sütik elfogadása</h2>
          </header>

          <div className="data">
            <p>Ez a weboldal sütiket használ, hogy jobb és relevánsabb böngészési élményt nyújtson Önnek.</p>
          </div>

          <div className="buttons">
            <button className="button" id="acceptBtn" onClick={handleAccept}>Elfogadom</button>
            <button className="button" id="declineBtn" onClick={handleDecline}>Elutasítom</button>
          </div>
        </div>
      </div>
    </>
  )
}