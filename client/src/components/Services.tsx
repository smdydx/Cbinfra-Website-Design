import { Truck, Ruler, Hammer, Construction,  ArrowUpRight, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const equipments = [
  { name: "Skid Steer Loader", icon: Truck, desc: "Versatile heavy equipment for digging." },
  { name: "Boom Placer", icon: Construction, desc: "Concrete placement solutions." },
  { name: "Baby Roller", icon: Ruler, desc: "Compaction for road works." },
  { name: "Manlift", icon: ArrowUpRight, desc: "Aerial work platforms." },
  { name: "Pick & Carry Crane", icon: Hammer, desc: "Mobile material handling." },
  { name: "Truck Mounted Skylift", icon: Truck, desc: "High reach access equipment." },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/30 relative">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-primary font-display font-bold text-xl uppercase tracking-widest mb-2">Our Fleet</h2>
            <h3 className="text-black font-display font-bold text-4xl md:text-5xl uppercase">Available on Rent</h3>
          </div>
          <p className="max-w-md text-muted-foreground">
            We offer a wide range of heavy machinery to suit your construction needs. Well-maintained and ready to deploy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipments.map((item, i) => (
            <Card key={i} className="group border-0 bg-white shadow-sm hover:shadow-xl transition-all duration-300 rounded-none overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300" />
              <CardHeader className="pt-8">
                <div className="w-14 h-14 bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <item.icon className="w-7 h-7 text-foreground" />
                </div>
                <CardTitle className="font-display text-2xl uppercase tracking-tight">{item.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">{item.desc}</p>
                <Button variant="link" className="p-0 text-foreground font-bold uppercase tracking-wider hover:text-primary transition-colors">
                  Get Quote <ArrowUpRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
