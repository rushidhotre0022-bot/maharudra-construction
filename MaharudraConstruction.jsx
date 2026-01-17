import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Wrench, Paintbrush, Droplets, Building2, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function MaharudraConstruction() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-600 via-orange-600 to-red-700 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_white,_transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 tracking-wide"
          >
            Maharudra Construction
          </motion.h1>
          <p className="text-lg md:text-xl mb-8 text-orange-100">
            Trusted Civil • Repair • Painting • Plumbing Services
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Button className="rounded-2xl shadow-xl bg-white text-orange-700 hover:bg-orange-50">
              <Phone className="mr-2 h-4 w-4" /> 9822421415
            </Button>
            <Button className="rounded-2xl shadow-xl bg-white/90 text-orange-700 hover:bg-orange-50">
              <Phone className="mr-2 h-4 w-4" /> 9503412622
            </Button>
            <a href="https://wa.me/919822421415" target="_blank" rel="noopener noreferrer">
              <Button className="rounded-2xl shadow-xl bg-green-600 hover:bg-green-700 text-white">
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
