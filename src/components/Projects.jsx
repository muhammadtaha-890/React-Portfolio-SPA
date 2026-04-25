import React, { useState } from "react";
import "./Projects.css";
import { motion } from "framer-motion";

const projectData = [
{
title:"Calculator",
category:"apps",
description:"A responsive calculator with real-time operations and keyboard support.",
tech:["HTML","CSS","JavaScript"],
demo:"https://calculator-project-pi-seven.vercel.app/",
code:"https://github.com/muhammadtaha-890/calculator-project"
},
{
title:"Task Manager",
category:"apps",
description:"Task manager app to track tasks with add, delete and completion features.",
tech:["React","CSS","LocalStorage"],
demo:"https://interactive-js-task-manager-nine.vercel.app/",
code:"https://github.com/muhammadtaha-890/Interactive-JS-Task-Manager"
},
{
title:"Portfolio Website",
category:"web",
description:"A professional developer portfolio website with modern UI.",
tech:["React","CSS","Framer Motion"],
demo:"https://semantic-portfolio-website-q1t5.vercel.app/index.html",
code:"https://github.com/muhammadtaha-890/semantic-portfolio-website"
},
{
title:"Weather Application",
category:"apps",
description:"Weather forecasting app using API to show real-time weather data.",
tech:["React","API","CSS"],
demo:"https://weather-application-theta-eight.vercel.app/",
code:"https://github.com/muhammadtaha-890/weather-application"
}
];

function Projects(){

const [filter,setFilter] = useState("all");

const filtered =
filter === "all"
? projectData
: projectData.filter(p => p.category === filter);

return(

<section className="projects" id="projects">

<h2 className="title">Projects</h2>

{/* FILTER BUTTONS */}

<div className="filters">

<button onClick={()=>setFilter("all")}>All</button>
<button onClick={()=>setFilter("apps")}>Apps</button>
<button onClick={()=>setFilter("web")}>Websites</button>

</div>

{/* PROJECT GRID */}

<div className="grid">

{filtered.map((project,index)=>(

<motion.div
className="card"
key={index}
whileHover={{scale:1.05,rotateX:5,rotateY:5}}
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.4}}
viewport={{once:true}}
>

<h3>{project.title}</h3>

<p>{project.description}</p>

<div className="tech">
{project.tech.map((t,i)=>(
<span key={i}>{t}</span>
))}
</div>

<div className="links">
<a href={project.demo}>Live</a>
<a href={project.code}>Code</a>
</div>

</motion.div>

))}

</div>

</section>

)

}

export default Projects;