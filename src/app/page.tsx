import Navbar from "@/Components/navbar";
import Hero from "@/Components/hero";
import About from "@/Components/about";
import WhyItWork from "@/Components/whyitworks";
import ServicesSection from "@/Components/services-section";
import Gallery from "@/Components/gallery";
import {Footer} from "@/Components/footer";


export default function Company() {
  return (
   <>
   
   <Navbar/>
   <Hero/>
   <About/>
   <WhyItWork/>
   <ServicesSection/>
   <Gallery/>
   <Footer/>


  
   </>
    );
  }