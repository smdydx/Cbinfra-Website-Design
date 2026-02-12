import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary" />
            <img 
              src="/hero-bg.png" 
              alt="About CBInfra" 
              className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          
          <div>
            <h2 className="text-primary font-display font-bold text-xl uppercase tracking-widest mb-2">Who We Are</h2>
            <h3 className="text-black font-display font-bold text-4xl md:text-5xl uppercase mb-8 leading-tight">
              Providing the best construction equipment <span className="bg-primary/20 px-2">rental services</span>
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6">
              CBInfra Solution is a well-known name in the market that offers cutting-edge solutions in construction, industrial, production environment, lifting material, and other equipment on rent.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              We integrate the latest technology in an age-old industry, and as a result, have set a new standard for quality. We work as per our clients' requirements and always give guidance in choosing the best quality equipment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "271+ Projects Completed",
                "41+ Happy Clients",
                "50+ Machineries",
                "Pan India Service"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary w-6 h-6" />
                  <span className="font-bold uppercase tracking-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
