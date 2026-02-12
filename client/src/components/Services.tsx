import { Truck, Ruler, Hammer, Construction, ArrowUpRight, Shield, Settings, Zap, HardHat, Drill } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const equipments = [
  { name: "Skid Steer Loader", icon: Truck, desc: "Bobcat for earthmoving." },
  { name: "Concrete Boom Placer", icon: Construction, desc: "Precise concrete pouring." },
  { name: "Baby Roller", icon: Ruler, desc: "Soil & Asphalt compaction." },
  { name: "Aerial Manlift", icon: ArrowUpRight, desc: "Working at height safety." },
  { name: "Hydraulic Truck Crane", icon: Hammer, desc: "Heavy lifting solution." },
  { name: "Crawler Crane", icon: Settings, desc: "Stable lifting for large sites." },
  { name: "Scissor Lift", icon: Zap, desc: "Vertical elevation platform." },
  { name: "Mini Excavator", icon: HardHat, desc: "Compact digging in tight spaces." },
  { name: "Truck Mounted Skylift", icon: Truck, desc: "Quick access to heights." },
  { name: "Jack Hammer", icon: Drill, desc: "Demolition and breaking." },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/30 relative">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-primary font-display font-bold text-xl uppercase tracking-widest mb-2">Our Fleet</h2>
            <h3 className="text-black font-display font-bold text-4xl md:text-5xl uppercase">10+ Premium Products</h3>
          </div>
          <p className="max-w-md text-muted-foreground">
            Explore our extensive range of high-performance machinery. Every unit is maintained to the highest standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipments.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="group border-0 bg-white shadow-sm hover:shadow-2xl transition-all duration-500 rounded-none overflow-hidden relative h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-100 group-hover:bg-primary transition-colors" />
                <CardHeader className="pt-10">
                  <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                    <item.icon className="w-8 h-8 text-foreground" />
                  </div>
                  <CardTitle className="font-display text-2xl uppercase tracking-tight group-hover:text-primary transition-colors">
                    {item.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-8 line-clamp-2">{item.desc}</p>
                  <Button variant="outline" className="w-full border-black rounded-none group-hover:bg-black group-hover:text-white transition-all">
                    Rent This Machine
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
