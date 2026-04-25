import React, { useState } from "react";
import "./Skills.css";
import { motion } from "framer-motion";

const skillsData = [
  { name: "HTML", level: 95, category: "Frontend" },
  { name: "CSS", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 85, category: "Frontend" },
  { name: "React", level: 80, category: "Frontend" },
  { name: "Node.js", level: 70, category: "Backend" },
  { name: "MongoDB", level: 65, category: "Backend" },
  { name: "Git", level: 85, category: "Tools" }
];

function Skills() {

const [filter,setFilter] = useState("All");

const filtered =
filter === "All"
? skillsData
: skillsData.filter((s)=>s.category === filter);

return (

<section className="skills" id="skills">

<h2 className="title">Skills</h2>

{/* FILTER */}
<div className="filters">

<button onClick={()=>setFilter("All")}>All</button>
<button onClick={()=>setFilter("Frontend")}>Frontend</button>
<button onClick={()=>setFilter("Backend")}>Backend</button>
<button onClick={()=>setFilter("Tools")}>Tools</button>

</div>

{/* GRID */}
<div className="grid">

{filtered.map((skill,index)=>(
<motion.div
className="card glass"
key={index}
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.4,delay:index*0.1}}
viewport={{once:true}}
>

{/* CIRCLE PROGRESS */}
<div className="circle">
<svg>
<circle className="bg" />
<circle
className="progress"
style={{
strokeDashoffset: 440 - (440 * skill.level) / 100
}}
/>
</svg>
<span>{skill.level}%</span>
</div>

<h3>{skill.name}</h3>

{/* BAR */}
<div className="bar">
<div
className="fill"
style={{width:`${skill.level}%`}}
></div>
</div>

</motion.div>
))}

</div>

</section>

)

}

export default Skills;