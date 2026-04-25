import React, { useState } from "react";
import "./Contact.css";
import { motion } from "framer-motion";

function Contact() {

const [form,setForm] = useState({
name:"",
email:"",
message:""
});

const handleChange = (e)=>{
setForm({...form,[e.target.name]:e.target.value});
}

const handleSubmit = (e)=>{
e.preventDefault();
alert("Message sent successfully!");
setForm({name:"",email:"",message:""});
}

return (

<section className="contact" id="contact">

<h2 className="title">Contact Me</h2>

<div className="contact-container">

{/* LEFT INFO */}
<motion.div
className="contact-info glass"
initial={{opacity:0,x:-80}}
whileInView={{opacity:1,x:0}}
transition={{duration:0.6}}
viewport={{once:true}}
>

<h3>Let's Work Together</h3>

<p>
Feel free to contact me for freelance work, collaborations,
or any web development projects.
</p>

<div className="info-box">
<p>📍 Pakistan</p>
<p>📧 muhammadtaha4311@gmail.com</p>
<p>📞 +92 3123939141</p>
</div>

<div className="socials">
<a href="https://github.com/muhammadtaha-890">GitHub</a>
<a href="https://www.linkedin.com/in/muhammadtaha-464wd/">LinkedIn</a>
<a href="https://www.instagram.com/taha_hereeee/">Instagram</a>
</div>

</motion.div>

{/* RIGHT FORM */}
<motion.form
className="contact-form glass"
onSubmit={handleSubmit}
initial={{opacity:0,x:80}}
whileInView={{opacity:1,x:0}}
transition={{duration:0.6}}
viewport={{once:true}}
>

<div className="input-box">
<input
type="text"
name="name"
value={form.name}
onChange={handleChange}
required
/>
<label>Name</label>
</div>

<div className="input-box">
<input
type="email"
name="email"
value={form.email}
onChange={handleChange}
required
/>
<label>Email</label>
</div>

<div className="input-box">
<textarea
name="message"
value={form.message}
onChange={handleChange}
required
></textarea>
<label>Message</label>
</div>

<button type="submit">Send Message</button>

</motion.form>

</div>

</section>

)

}

export default Contact;