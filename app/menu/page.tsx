// app/menu/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import MenuCard from "@/components/MenuCard";
import { Wine, UtensilsCrossed, Fish, Pizza, Dessert, Salad } from "lucide-react";

const categories = [
  { id: "starters", label: "Starters", icon: <Salad size={18} /> },
  { id: "pasta", label: "Pasta", icon: <UtensilsCrossed size={18} /> },
  { id: "pizza", label: "Pizza", icon: <Pizza size={18} /> },
  { id: "seafood", label: "Seafood", icon: <Fish size={18} /> },
  { id: "desserts", label: "Desserts", icon: <Dessert size={18} /> },
  { id: "wine", label: "Wine Collection", icon: <Wine size={18} /> },
];

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const menuItems: Record<string, MenuItem[]> = {
  starters: [
    {
      name: "Bruschetta al Pomodoro",
      description: "Toasted ciabatta with vine-ripened tomatoes, fresh basil, garlic, and extra virgin olive oil.",
      price: "LKR 2,400",
      image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=600&auto=format&fit=crop",
      category: "Starters",
    },
    {
      name: "Carpaccio di Manzo",
      description: "Thinly sliced Wagyu beef with arugula, shaved parmesan, and truffle oil.",
      price: "LKR 4,800",
      image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?q=80&w=600&auto=format&fit=crop",
      category: "Starters",
    },
    {
      name: "Arancini Siciliani",
      description: "Golden fried saffron risotto balls stuffed with mozzarella and ragu.",
      price: "LKR 2,800",
      image: "https://images.unsplash.com/photo-1633436375155-9e09c1ed977a?q=80&w=600&auto=format&fit=crop",
      category: "Starters",
    },
    {
      name: "Caprese di Bufala",
      description: "Buffalo mozzarella, heirloom tomatoes, basil pesto, and aged balsamic.",
      price: "LKR 3,200",
      image: "https://images.unsplash.com/photo-1608032077018-c9aad9565d2b?q=80&w=600&auto=format&fit=crop",
      category: "Starters",
    },
  ],
  pasta: [
    {
      name: "Truffle Tagliatelle",
      description: "Handmade ribbon pasta with black truffle cream, wild mushrooms, and pecorino romano.",
      price: "LKR 6,800",
      image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=600&auto=format&fit=crop",
      category: "Pasta",
    },
    {
      name: "Lobster Risotto",
      description: "Creamy carnaroli rice with fresh Atlantic lobster, saffron, and aged parmesan.",
      price: "LKR 8,500",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=600&auto=format&fit=crop",
      category: "Pasta",
    },
    {
      name: "Pappardelle al Ragù",
      description: "Wide ribbon pasta with slow-cooked beef and pork ragu, red wine, and herbs.",
      price: "LKR 5,600",
      image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop",
      category: "Pasta",
    },
    {
      name: "Gnocchi al Pesto",
      description: "Potato gnocchi with fresh basil pesto, pine nuts, and burrata cream.",
      price: "LKR 4,900",
      image: "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?q=80&w=600&auto=format&fit=crop",
      category: "Pasta",
    },
  ],
  pizza: [
    {
      name: "Margherita DOP",
      description: "San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil.",
      price: "LKR 3,800",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop",
      category: "Pizza",
    },
    {
      name: "Diavola",
      description: "Spicy salami, nduja, chili flakes, mozzarella, and tomato sauce.",
      price: "LKR 4,500",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop",
      category: "Pizza",
    },
    {
      name: "Quattro Formaggi",
      description: "Gorgonzola, mozzarella, fontina, parmesan with truffle honey drizzle.",
      price: "LKR 5,200",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
      category: "Pizza",
    },
    {
      name: "Prosciutto e Rucola",
      description: "Parma ham, wild arugula, shaved parmesan, and cherry tomatoes.",
      price: "LKR 5,800",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
      category: "Pizza",
    },
  ],
  seafood: [
    {
      name: "Branzino al Forno",
      description: "Oven-roasted Mediterranean sea bass with lemon, capers, and herb crust.",
      price: "LKR 7,800",
      image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?q=80&w=600&auto=format&fit=crop",
      category: "Seafood",
    },
    {
      name: "Gamberoni alla Griglia",
      description: "Grilled king prawns with garlic butter, white wine, and parsley.",
      price: "LKR 8,200",
      image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?q=80&w=600&auto=format&fit=crop",
      category: "Seafood",
    },
    {
      name: "Frutti di Mare",
      description: "Mixed seafood in a rich tomato broth with toasted sourdough.",
      price: "LKR 6,900",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop",
      category: "Seafood",
    },
  ],
  desserts: [
    {
      name: "Tiramisu Classico",
      description: "Layers of espresso-soaked savoiardi, mascarpone cream, and dark cocoa.",
      price: "LKR 2,800",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop",
      category: "Dessert",
    },
    {
      name: "Panna Cotta al Frutto di Bosco",
      description: "Silky vanilla panna cotta with mixed berry compote and mint.",
      price: "LKR 2,400",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=600&auto=format&fit=crop",
      category: "Dessert",
    },
    {
      name: "Cannoli Siciliani",
      description: "Crispy pastry shells filled with sweet ricotta, pistachios, and candied orange.",
      price: "LKR 2,600",
      image: "https://images.unsplash.com/photo-1631367730855-ba78e69f59f2?q=80&w=600&auto=format&fit=crop",
      category: "Dessert",
    },
    {
      name: "Tortino al Cioccolato",
      description: "Warm chocolate lava cake with vanilla gelato and gold leaf.",
      price: "LKR 3,200",
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=600&auto=format&fit=crop",
      category: "Dessert",
    },
  ],
  wine: [
    {
      name: "Barolo DOCG 2019",
      description: "Full-bodied red from Piedmont. Notes of cherry, rose, and truffle.",
      price: "LKR 28,000",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop",
      category: "Wine",
    },
    {
      name: "Brunello di Montalcino 2018",
      description: "Elegant Tuscan red with dark fruit, leather, and spice undertones.",
      price: "LKR 32,000",
      image: "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=600&auto=format&fit=crop",
      category: "Wine",
    },
    {
      name: "Prosecco Superiore Valdobbiadene",
      description: "Crisp, aromatic sparkling wine with green apple and white peach.",
      price: "LKR 12,000",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?q=80&w=600&auto=format&fit=crop",
      category: "Wine",
    },
    {
      name: "Amarone della Valpolicella 2017",
      description: "Rich, velvety red with dried fruit, chocolate, and spice.",
      price: "LKR 35,000",
      image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop",
      category: "Wine",
    },
  ],
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("starters");

  return (
    <>
      {/* Page Hero */}
      <section className="relative h-[55vh] min-h-[450px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop"
          alt="The FoodCort Colombo Menu"
          speed={0.2}
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/65" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm mb-4">Curated Excellence</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#f5f0e8] mb-6">
              Our <span className="text-gradient-gold">Menu</span>
            </h1>
            <p className="text-[#c5bfb0] text-lg max-w-2xl mx-auto">
              A celebration of Italian gastronomy — from timeless classics to contemporary creations.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm uppercase tracking-[0.1em] transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-[#c9a96e] text-[#0d0d0d] font-semibold shadow-[0_0_20px_rgba(201,169,110,0.3)]"
                    : "bg-[#1a1a1a] text-[#a09880] hover:text-[#f5f0e8] hover:bg-[#252525] border border-[#2a2a2a]"
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {menuItems[activeCategory]?.map((item, i) => (
                <MenuCard key={item.name} {...item} delay={i * 0.08} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Wine List Note */}
          {activeCategory === "wine" && (
            <AnimatedSection className="text-center mt-12 p-8 rounded-xl border border-[#c9a96e]/15 bg-[#141414]">
              <Wine size={32} className="text-[#c9a96e] mx-auto mb-4" />
              <p className="text-[#c5bfb0] max-w-xl mx-auto">
                Our full wine list features over 200 labels from Italy&apos;s most prestigious
                vineyards. Please ask your sommelier for the complete wine book and pairing
                recommendations.
              </p>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  );
}