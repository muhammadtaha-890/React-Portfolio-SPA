import React, { useState } from "react";
import "./Blog.css";
import { motion } from "framer-motion";

const blogData = [
  {
    title: "How I Became a React Developer",
    category: "Career",
    featured: true,
    description: "My journey from beginner to professional frontend developer.",
    tags: ["React", "Journey"]
  },
  {
    title: "JavaScript Tips Every Developer Must Know",
    category: "JavaScript",
    featured: false,
    description: "Important JS concepts that improve your coding skills.",
    tags: ["JS", "Tips"]
  },
  {
    title: "Modern UI Design Principles",
    category: "Design",
    featured: true,
    description: "Learn how to build clean and modern user interfaces.",
    tags: ["UI", "Design"]
  },
  {
    title: "React Performance Optimization",
    category: "React",
    featured: false,
    description: "Speed up your React apps using best practices.",
    tags: ["React", "Performance"]
  }
];

function Blog() {

const [filter,setFilter] = useState("All");
const [search,setSearch] = useState("");

const filtered = blogData.filter((b)=>{
return (
(filter === "All" || b.category === filter) &&
b.title.toLowerCase().includes(search.toLowerCase())
);
});

return (

<section className="blog" id="blog">

<h2 className="title">Latest Blogs</h2>

{/* CONTROLS */}
<div className="controls">

<input
type="text"
placeholder="Search blogs..."
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="filters">

<button onClick={()=>setFilter("All")}>All</button>
<button onClick={()=>setFilter("React")}>React</button>
<button onClick={()=>setFilter("JavaScript")}>JS</button>
<button onClick={()=>setFilter("Design")}>Design</button>

</div>

</div>

{/* BLOG GRID */}
<div className="grid">

{filtered.map((blog,index)=>(
<motion.div
className="card glass"
key={index}
initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.4,delay:index*0.1}}
viewport={{once:true}}
>

{/* FEATURED BADGE */}
{blog.featured && <span className="badge">Featured</span>}

<h3>{blog.title}</h3>

<p>{blog.description}</p>

{/* TAGS */}
<div className="tags">
{blog.tags.map((tag,i)=>(
<span key={i}>{tag}</span>
))}
</div>

<div className="meta">
<span>{blog.category}</span>
<span>• 5 min read</span>
</div>

<a href="#" className="link">Read More →</a>

</motion.div>
))}

</div>

</section>

)

}

export default Blog;