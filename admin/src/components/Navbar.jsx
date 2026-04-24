import React, { useEffect, useRef, useState, useCallback, useLayoutEffect } from 'react'
import { navbarStyles as ns } from '../assets/dummyStyles.js';
import logoImg from '../assets/logo.png';
import { Link } from 'react-router-dom';
import { Home, Menu, X, UserPlus, Users, Calendar, Grid, PlusSquare, List} from 'lucide-react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth, useClerk, useUser } from '@clerk/react';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const navInnerRef = useRef(null);
    const indicatorRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();

    //CERK

    const clerk = useClerk?.();
    const {getToken, isLoaded: authLoaded} =  useAuth();
    const {isSignedIn, user, isLoaded: userLoaded} = useUser();

    // Slideing Active Indicator Logic

    const moveIndicator = useCallback(() => {
    const container = navInnerRef.current;
    const ind = indicatorRef.current;
    if (!container || !ind) return;

    const active = container.querySelector(".nav-item.active");
    if (!active) {
      ind.style.opacity = "0";
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    const left = activeRect.left - containerRect.left + container.scrollLeft;
    const width = activeRect.width;

    ind.style.transform = `translateX(${left}px)`;
    ind.style.width = `${width}px`;
    ind.style.opacity = "1";
  }, []);

  //It will be moving in 0.12 sec.

  useLayoutEffect(() => {
    moveIndicator();
    const t = setTimeout(() => {
      moveIndicator();
    }, 120);
    return () => clearTimeout(t);
  }, [location.pathname, moveIndicator]);

  //it will help in scrolling on X-axis.
  useEffect(() => {
    const container = navInnerRef.current;
    if (!container) return;

    const onScroll = () => {
      moveIndicator();
    };
    container.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => {
      moveIndicator();
    });
    ro.observe(container);
    if (container.parentElement) ro.observe(container.parentElement);

    window.addEventListener("resize", moveIndicator);

    moveIndicator();

    return () => {
      container.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("resize", moveIndicator);
    };
  }, [moveIndicator]);

  //it will toggle menu for mobile view. ie: close when we click on escape key.

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

// when the user clicks on signed in button, fetch a token and save it in local storage and navigate to home page.
useEffect(() => {
    let mounted = true;
    const storeToken =async () => {
        if (!authLoaded || !userLoaded) return;
        if(!isSignedIn) {
            try {
                localStorage.removeItem("clerk_Token");

            }
            catch(e){
                //ignore Error
            }
            return ;
        }

        try {
            if(getToken){
                const token = await getToken();
                if(!mounted) return;
                if(token){

                    try {
                        localStorage.setItem("clerk_Token", token);
                    }
                    catch(e){  
                        console.warn("Failed to store token in localStorage:", e);

                    }
                }
            }

        }
        catch(e){
            console.warn("Couldn't retrieve token:", e);
        }
    }
    storeToken();

    return () => {
        mounted = false;
    };

}, [isSignedIn, getToken, authLoaded, userLoaded]);


//to open clerk sign in box when user clicks on login button.
const handleOpenSignIn = () => {
    if(!clerk || !clerk.openSignIn){
        console.warn("Clerk instance or openSignIn method is not available.");
        return;
    } 
    clerk.openSignIn();
    navigate("/h");
};


// to signout when user clicks on signout button.
const handleSignOut = async () => {
    if(!clerk || !clerk.signOut){
        console.warn("Clerk instance or signOut method is not available.");
        return;
    }
    try{
    await clerk.signOut();
    }catch(e){
        console.error("Error signing out:", e);
    }
    finally{
        try{
        localStorage.removeItem("clerk_Token");
        }
        catch(e){
            console.warn("Failed to remove token from localStorage:", e);
        }
        navigate("/");
    }
};



  return (
    <header className={ns.header}>
        <nav className={ns.navContainer}>
            <div className={ns.flexContainer}>
                <div className={ns.logoContainer}>
                    <img src={logoImg} alt="logo" className={ns.logoImage} />

                    <Link to="/">
                        <div className={ns.logoLink}>MEDIcare</div>
                        <div className={ns.logoSubtext}>Your Health, Our Priority</div>
                    </Link>
                </div>

                {/*Center navigation items*/}

                <div className={ns.centerNavContainer}>
                    <div className={ns.glowEffect}>
                        <div className={ns.centerNavInner}>
                            <div ref={navInnerRef} tabIndex={0} className={ns.centerNavScrollContainer}
                            style={{
                                WebkitOverflowScrolling: 'touch',
                            }}
                            >
                                <CenterNavItem
                                    to="/h"
                                    label="Dashboard"
                                    icon={<Home size={16}/>}
                                 />
                                <CenterNavItem
                                    to="/add"
                                    label="Add Doctor"
                                    icon={<UserPlus size={16}/>}
                                />
                                <CenterNavItem
                                    to="/list"
                                    label="List Doctors"
                                    icon={<Users size={16}/>}
                                />
                                <CenterNavItem
                                    to="/appointments"
                                    label="Appointments"
                                    icon={<Calendar size={16}/>}
                                />
                                
                                <CenterNavItem
                                    to="/service-dashboard"
                                    label="Service Dashboard"
                                    icon={<Grid size={16}/>}
                                />
                                <CenterNavItem
                                    to="/add-services"
                                    label="Add Services"
                                    icon={<PlusSquare size={16}/>}
                                />
                                <CenterNavItem
                                    to="/list-service"
                                    label="List Services"
                                    icon={<List size={16}/>}
                                />
                                <CenterNavItem
                                    to="/service-appointments"
                                    label="Service Appointments"
                                    icon={<Calendar size={16}/>}
                                />


                            </div>
                        </div>
                    </div>
                </div>

                {/*Right side user profile and actions*/}

                <div className={ns.rightContainer}>

                    {/* For Authenticated User */}
                    
                    {isSignedIn ? (
                        <button onClick={handleSignOut} className={ns.signOutButton + " " + ns.cursorPointer}>
                             Sign Out
                        </button>
                        ) : (
                            <div className= "hidden lg:flex items-center gap-2">
                                <button 
                                    onClick={handleOpenSignIn}
                                    className={ns.loginButton + " " + ns.cursorPointer}
                                >
                                    Log In
                                </button>
                            </div>
                        )}

                {/*Mobile Toggle Button*/}
                <button className={ns.mobileMenuButton} onClick={()=> setOpen((v) => !v)}>
                    {open ? <X size={18}/> : <Menu size={18}/>}
                </button>
                </div>
            </div>

            {/*Mobile Navigarion Menu*/}
            {open && (
                <div className={ns.mobileOverlay} onClick={() => setOpen(false)}/>
            )}

            {open && (
                <div className={ns.mobileMenuContainer} id="mobile-menu">
              <div className={ns.mobileMenuInner}>
                    <MobileItem
                    to="/h"
                    label="Dashboard"
                    icon={<Home size={16} />}
                    onClick={() => setOpen(false)}
                />

                <MobileItem
                    to="/add"
                    label="Add Doctor"
                    icon={<UserPlus size={16} />}
                    onClick={() => setOpen(false)}
                />
                <MobileItem
                    to="/list"
                    label="List Doctors"
                    icon={<Users size={16} />}
                    onClick={() => setOpen(false)}
                />
                <MobileItem
                    to="/appointments"
                    label="Appointments"
                    icon={<Calendar size={16} />}
                    onClick={() => setOpen(false)}
                />

                <MobileItem
                    to="/service-dashboard"
                    label="Service Dashboard"
                    icon={<Grid size={16} />}
                    onClick={() => setOpen(false)}
                />
                <MobileItem
                    to="/add-service"
                    label="Add Service"
                    icon={<PlusSquare size={16} />}
                    onClick={() => setOpen(false)}
                />
                <MobileItem
                    to="/list-service"
                    label="List Services"
                    icon={<List size={16} />}
                    onClick={() => setOpen(false)}
                />
                <MobileItem
                    to="/service-appointments"
                    label="Service Appointments"
                    icon={<Calendar size={16} />}
                    onClick={() => setOpen(false)}
                />

                <div className={ns.mobileAuthContainer}>
                    {isSignedIn ? (
                        <button onClick= { ()=> {
                            handleSignOut();
                            setOpen(false);
                        }}  
                        className={ns.mobileSignOutButton}>
                             Sign Out
                        </button>
                    ) : (
                        <div className="space-y-2">
                            <button 
                                onClick={() => {
                                    handleOpenSignIn();
                                    setOpen(false);
                                }}
                                className={ns.mobileLoginButton + " " + ns.cursorPointer}
                            >
                                Log In
                            </button>
                        </div>
                    )}
                </div>
                
            </div>
            </div>

            )}
        </nav> 
    </header>
  );
};

export default Navbar;

function CenterNavItem({ to, icon, label }) {
    return (
        <NavLink
            to={to} end className={({ isActive }) => `nav-item ${isActive ? "active" : ""} ${ns.centerNavItemBase} 
                ${isActive ? ns.centerNavItemActive : ns.centerNavItemInactive}`}
        >
            <span>{icon}</span>
            <span className="font-medium">{label}</span>
        </NavLink>

    );
}
    
function MobileItem({ to, icon, label, onClick }) {
    return (
        <NavLink
            to={to} end onClick={onClick} className={({ isActive }) => ` ${ns.mobileItemBase} ${ isActive ? ns.mobileItemActive : ns.mobileItemInactive
            }`}
        >
            {icon}
            <span className="font-medium text-sm">{label}</span>
        </NavLink>  
    );
}