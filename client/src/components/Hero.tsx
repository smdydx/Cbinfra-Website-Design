import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="/hero-bg.png" 
          alt="Construction Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-20 px-4 pt-20">
        <div className="max-w-4xl">
          <h2 className="text-primary font-display font-bold text-xl md:text-2xl uppercase tracking-[0.2em] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Welcome to CBInfra Solution
          </h2>
          <h1 className="text-white font-display font-bold text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.9] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Construction <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">Equipment</span> <br/>
            <span className="text-primary">Rental Services</span>
          </h1>
          
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mb-10 font-light border-l-4 border-primary pl-6 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            We provide high-quality construction equipment on rent. From Skid Steer Loaders to Cranes, we power your infrastructure projects with reliability and efficiency.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90 font-bold uppercase tracking-widest rounded-none h-14 px-8 text-lg group">
              Explore Fleet
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-black font-bold uppercase tracking-widest rounded-none h-14 px-8 text-lg">
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Yellow geometric accent */}
      <div className="absolute bottom-0 right-0 w-1/3 h-4 bg-primary" />
      <div className="absolute bottom-4 right-0 w-1/4 h-4 bg-white" />
    </section>
  );
}
