import React, { useState, useEffect } from 'react'
import "./Nav.css"

export default function Nav() {

    const [show, setshow] = useState(false);

    useEffect(() => {
      window.addEventListener("scroll", () => {
        if(window.scrollY > 50){
            setshow(true);
        }else{
            setshow(false);
        }
      });
    
      return () => {
        window.removeEventListener("scroll", () => {});
      };
    }, []);
    

  return (
    <nav className={`nav ${show && "nav__black"}`}>
        <img 
            alt='Netflix logo'
            src={process.env.PUBLIC_URL + '/Netflix_logo.jpg'}
            className='nav__logo'
            onClick={() => window.location.reload()}
        />
        <img 
            alt='User logged'
            src={process.env.PUBLIC_URL + '/User_logo.jpg'}
            className='nav__avatar'
        />
    </nav>
  )
}
