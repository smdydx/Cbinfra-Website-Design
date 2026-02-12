import { Home, Info, Construction, Phone, MessageSquare, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { id: 'home', label: 'Home', icon: Home, href: '#home' },
  { id: 'about', label: 'About', icon: Info, href: '#about' },
  { id: 'fleet', label: 'Fleet', icon: Construction, href: '#services' },
  { id: 'contact', label: 'Contact', icon: Phone, href: '#contact' },
];

export function MobileNavBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-4">
      <div className="bg-black/90 backdrop-blur-lg border border-white/10 flex items-center justify-around h-16 rounded-2xl shadow-2xl">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center justify-center gap-1 group w-full"
          >
            <item.icon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-medium uppercase tracking-tighter text-gray-400 group-hover:text-primary transition-colors">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function FloatingActions() {
  return (
    <div className="fixed right-6 bottom-24 z-50 flex flex-col gap-3">
      <a 
        href="https://wa.me/919210278910" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
      </a>
      <a 
        href="mailto:sbservice10@gmail.com"
        className="w-12 h-12 bg-primary text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <Mail className="w-6 h-6" />
      </a>
      <a 
        href="tel:+919210278910"
        className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-lg border border-black/5 hover:scale-110 transition-transform"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
