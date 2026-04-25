import React, { useEffect, useRef, useState } from "react";
import "./Header.css";
import { motion } from "framer-motion";

function Header() {

const [open,setOpen] = useState(false);
const [active,setActive] = useState("home");
const [hide,setHide] = useState(false);
const [progress,setProgress] = useState(0);

const lastScroll = useRef(0);

const links = ["home","about","projects","skills","feedback","blog","contact"];

useEffect(()=>{

const handleScroll = () => {

const current = window.scrollY;

/* AUTO HIDE */
if(current > lastScroll.current){
setHide(true);
}else{
setHide(false);
}
lastScroll.current = current;

/* PROGRESS BAR */
const height = document.documentElement.scrollHeight - window.innerHeight;
setProgress((current / height) * 100);

/* ACTIVE SECTION */
links.forEach(id=>{
const el = document.getElementById(id);
if(el){
const top = el.offsetTop - 150;
const bottom = top + el.offsetHeight;

if(current >= top && current < bottom){
setActive(id);
}
}
});

};

window.addEventListener("scroll",handleScroll);
return ()=>window.removeEventListener("scroll",handleScroll);

},[]);

/* SMOOTH SCROLL */
const scrollToSection = (id)=>{
const el = document.getElementById(id);
if(el){
el.scrollIntoView({behavior:"smooth"});
}
setOpen(false);
};

return (

<motion.header
className={`header ${hide ? "hide" : ""}`}
initial={{y:-80,opacity:0}}
animate={{y:0,opacity:1}}
transition={{duration:0.4}}
>

{/* PROGRESS BAR */}
<div className="progress-bar">
<div style={{width:`${progress}%`}}></div>
</div>

{/* LOGO */}
<div className="logo">
<span>Muhammad Taha</span>
</div>

{/* NAV LINKS */}
<ul className={open ? "nav active" : "nav"}>

{links.map((item)=>(
<li key={item}>
<a
onClick={()=>scrollToSection(item)}
className={active === item ? "active" : ""}
>
{item.toUpperCase()}
</a>
</li>
))}

</ul>

{/* HAMBURGER */}
<div className="menu" onClick={()=>setOpen(!open)}>
<span></span>
<span></span>
<span></span>
</div>

</motion.header>

)

}

export default Header;