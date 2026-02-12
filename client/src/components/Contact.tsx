import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Yellow accent */}
      <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-primary font-display font-bold text-xl uppercase tracking-widest mb-2">Get In Touch</h2>
            <h3 className="font-display font-bold text-4xl md:text-5xl uppercase mb-8">Contact For Renting Solution</h3>
            
            <div className="space-y-8 mt-12">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Phone className="w-6 h-6 text-primary group-hover:text-black" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl uppercase mb-1">Phone</h4>
                  <p className="text-gray-400 font-light">+91-9210278910</p>
                  <p className="text-gray-400 font-light">+91-7290055900</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Mail className="w-6 h-6 text-primary group-hover:text-black" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl uppercase mb-1">Email</h4>
                  <p className="text-gray-400 font-light">sbservice10@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-primary group-hover:text-black" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl uppercase mb-1">Location</h4>
                  <p className="text-gray-400 font-light max-w-xs">
                    Khasra No. 622, 623, 626, 627, House Pvt Godown, Ground Floor Village Kadipur, North Delhi 110036
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 md:p-12 border border-white/10 backdrop-blur-sm">
            <h4 className="font-display font-bold text-2xl uppercase mb-6">Send us a message</h4>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Name</label>
                  <Input className="bg-transparent border-white/20 focus:border-primary text-white h-12 rounded-none" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Phone</label>
                  <Input className="bg-transparent border-white/20 focus:border-primary text-white h-12 rounded-none" placeholder="Your Phone" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Service</label>
                <Input className="bg-transparent border-white/20 focus:border-primary text-white h-12 rounded-none" placeholder="e.g. Skid Steer Loader" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Message</label>
                <Textarea className="bg-transparent border-white/20 focus:border-primary text-white min-h-[120px] rounded-none resize-none" placeholder="Describe your requirement..." />
              </div>

              <Button className="w-full bg-primary text-black hover:bg-primary/90 font-bold uppercase tracking-widest h-14 rounded-none text-lg">
                Send Request
              </Button>
            </form>
          </div>

        </div>
        
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 CBInfra Solution. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </section>
  );
}
