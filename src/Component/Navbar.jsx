import React from 'react'
import { ArrowLeft, ArrowRight } from "lucide-react";
// import "./Navbar.css";

const Navbar = () => {
  return (
   <div className="navbar flex justify-between" >
      <ArrowLeft size={28} />
      <ArrowRight size={28} />
       {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left-icon lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
    
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-icon lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg> */}
    </div>
  
  )
}

export default Navbar
