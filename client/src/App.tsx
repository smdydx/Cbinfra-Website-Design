import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { MobileNavBar, FloatingActions } from "@/components/MobileUI";
import { Toaster } from "@/components/ui/toaster";

function App() {
  return (
    <div className="bg-background min-h-screen pb-20 md:pb-0">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      
      {/* Mobile-specific components */}
      <MobileNavBar />
      <FloatingActions />
      
      <Toaster />
    </div>
  );
}

export default App;
