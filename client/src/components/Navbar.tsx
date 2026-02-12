import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => (
  <a 
    href={href} 
    onClick={(e) => {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      onClick?.();
    }}
    className="text-lg font-medium hover:text-primary transition-colors uppercase tracking-wider"
  >
    {children}
  </a>
);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
      scrolled ? "bg-white/95 backdrop-blur-md py-2 border-border/50 shadow-sm" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary flex items-center justify-center font-display font-bold text-2xl text-black">
            CB
          </div>
          <span className={cn(
            "font-display text-2xl font-bold uppercase tracking-tight",
            scrolled ? "text-foreground" : "text-white mix-blend-difference"
          )}>
            Infra Solution
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className={cn(
            "flex gap-6",
             scrolled ? "text-foreground" : "text-white mix-blend-difference"
          )}>
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#services">Equipment</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
          <Button className="bg-primary text-black hover:bg-primary/90 font-bold uppercase tracking-widest rounded-none px-6">
            Get Quote
          </Button>
        </div>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-primary">
              <Menu className="h-8 w-8" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-white border-l-primary/20">
            <div className="flex flex-col gap-8 mt-10">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#about">About</NavLink>
              <NavLink href="#services">Equipment</NavLink>
              <NavLink href="#contact">Contact</NavLink>
              <Button className="bg-primary text-black font-bold uppercase w-full rounded-none">
                Call Now
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
