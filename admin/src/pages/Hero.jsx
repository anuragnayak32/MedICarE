import React from 'react';
import Navbar from '../components/Navbar.jsx';
import {heroStyles} from '../assets/dummyStyles.js';
import logoImg from '../assets/logo.png';

const Hero = ({role= 'admin', userName="Doctor"}) => {
  const isDoctor = role === 'doctor';
  return (
    <div className={heroStyles.container}>
        <Navbar/>
        <main className={heroStyles.mainContainer}>
          <section className={heroStyles.section}>
            <div className={heroStyles.decorativeBg.container}>
              <div className= {heroStyles.decorativeBg.blurBackground}>
                <div className={heroStyles.decorativeBg.blurShape}></div>
                </div>  

                <div className={heroStyles.contentBox}>
                  <div className={heroStyles.logoContainer}>
                    <img src={logoImg} alt="Logo" className={heroStyles.logoImage}/>
                </div>

                <h1 className={heroStyles.heading}>
                  {isDoctor ? `Welcome, Dr. ${userName}!` : `Welcome to MEDICARE Admin Pannel, ${userName}!`}
                </h1>
                <p className={heroStyles.description}>
                  {isDoctor ? "Access your patient records, manage appointments, and review medical reports securely from your dashboard." : 
                  "Manage your hospital operations, doctors, staff, patients records, and system settings from a centralized panel."}
                </p>

                {/* info cards */}
                
                <div className={heroStyles.infoCards.container}>

                  <div className={heroStyles.infoCards.card}>
                    <h3 className={heroStyles.infoCards.cardTitle}> Secure Access </h3>
                     <p className={heroStyles.infoCards.cardText}>
                       Role-based Login with protected medical data. 
                     </p>
                  </div>
                  <div className={heroStyles.infoCards.card}>
                    <h3 className={heroStyles.infoCards.cardTitle}> Real-Time Management </h3>
                    <p className={heroStyles.infoCards.cardText}>
                      Access real-time updates on hospital activity and patient status.
                    </p>
                  </div>
                  <div className={heroStyles.infoCards.card}>
                    <h3 className={heroStyles.infoCards.cardTitle}> Medical Dashboard </h3>
                    <p className={heroStyles.infoCards.cardText}>
                      Clean, fast and doctor-friendly dashboard for efficient healthcare management.
                    </p>
                  </div>
                </div>
              </div>
              
            </div>
            </section> 

        </main>
    
    </div>
  );
};

export default Hero;