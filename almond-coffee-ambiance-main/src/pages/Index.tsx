import { useState } from "react";
import { Link, useLocation, Routes, Route } from "react-router-dom";
import { Menu, X, Instagram, Star, Wifi, TreePine, Users, MapPin, Coffee, Music, Clock, Phone, Award, Flame, Heart, CakeSlice, Sandwich } from "lucide-react";
import heroImg from "@/assets/hero-latte.jpg";
import interiorImg from "@/assets/cafe-interior.jpg";
import matchaImg from "@/assets/matcha.jpg";
import bakeryImg from "@/assets/bakery.jpg";
import dessertsImg from "@/assets/desserts.jpg";
import roasteryImg from "@/assets/roastery.jpg";

/* ─── Nav ─── */
const navLinks = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "The Roastery", path: "/roastery" },
  { label: "Locations", path: "/locations" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link to="/" className="font-display text-xl font-bold tracking-wide text-primary">Almond Coffee House</Link>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link key={l.path} to={l.path} className={`text-sm font-medium tracking-wide transition-colors hover:text-primary ${location.pathname === l.path ? "text-primary border-b-2 border-primary pb-0.5" : "text-muted-foreground"}`}>{l.label}</Link>
          ))}
          <a href="https://instagram.com/almondcoffeehouse" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={18} /></a>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      {open && (
        <div className="md:hidden bg-background border-b border-border animate-fade-in">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navLinks.map((l) => (
              <Link key={l.path} to={l.path} onClick={() => setOpen(false)} className={`text-base font-medium ${location.pathname === l.path ? "text-primary" : "text-muted-foreground"}`}>{l.label}</Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

/* ─── Footer ─── */
const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-display text-2xl font-bold mb-4">Almond Coffee House</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">Amman's premier specialty roastery — freshly roasted beans, artisan bakery, and a space to inspire.</p>
          <div className="flex items-center gap-1 mt-4 text-warm-gold">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-semibold">4.6 / 5</span>
            <span className="text-primary-foreground/60 text-sm ml-1">(5,000+ Reviews)</span>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Visit Us</h4>
          <div className="flex items-start gap-2 text-sm text-primary-foreground/70 mb-2"><MapPin size={16} className="mt-0.5 shrink-0" /><span>Zaal Abu Tayee St, Mecca Street, Amman, Jordan</span></div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70"><Clock size={16} className="shrink-0" /><span>Daily, 7:00 AM – 12:00 AM</span></div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Follow Along</h4>
          <a href="https://instagram.com/almondcoffeehouse" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"><Instagram size={18} />@almondcoffeehouse</a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-12 pt-6 text-center text-xs text-primary-foreground/40">© {new Date().getFullYear()} Almond Coffee House. All rights reserved.</div>
    </div>
  </footer>
);

/* ─── Layout ─── */
const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1 pt-16">{children}</main>
    <Footer />
  </div>
);

/* ─── Home Page ─── */
const branchNames = ["Mecca St", "Rabiyeh", "Khalda", "8th Circle", "City Mall", "University St"];

const HomePage = () => (
  <Layout>
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Almond Latte with beautiful latte art" className="w-full h-full object-cover" width={1280} height={800} />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/50 to-transparent" />
      </div>
      <div className="relative container mx-auto px-4 lg:px-8">
        <div className="max-w-xl animate-fade-up">
          <p className="text-almond font-body text-sm uppercase tracking-[0.2em] mb-4">Specialty Roastery · Amman, Jordan</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream leading-tight mb-6">Where Every Cup Tells a Story</h1>
          <p className="text-cream/80 text-lg mb-8 leading-relaxed">Freshly roasted in-house, served with soul. Home of the signature Almond Latte and Amman's favourite artisan bakery.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/menu" className="inline-flex items-center gap-2 bg-warm-gold text-espresso font-semibold px-6 py-3 rounded-lg hover:brightness-110 transition"><Coffee size={18} />Explore Our Menu</Link>
            <Link to="/locations" className="inline-flex items-center gap-2 border border-cream/40 text-cream px-6 py-3 rounded-lg hover:bg-cream/10 transition"><MapPin size={18} />Find a Branch</Link>
          </div>
          <div className="flex items-center gap-1 mt-8 text-warm-gold">
            <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={14} fill="currentColor" className="opacity-60" />
            <span className="text-cream/80 text-sm ml-2">4.6 / 5 (5,000+ Reviews)</span>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-secondary py-6 border-y border-border">
      <div className="container mx-auto px-4 lg:px-8 flex flex-wrap justify-center gap-8 md:gap-16">
        {[{ icon: Wifi, label: "Free High-Speed WiFi" }, { icon: TreePine, label: "Outdoor Seating" }, { icon: Users, label: "Meeting Rooms" }, { icon: Music, label: "Live Jazz Nights" }].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-muted-foreground"><Icon size={20} className="text-wood" /><span className="text-sm font-medium">{label}</span></div>
        ))}
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-warm-gold font-body text-sm uppercase tracking-[0.15em] mb-3">The Almond Experience</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Live Jazz, Good Books & Great Coffee</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Whether you're deep in study mode, catching up with friends, or soaking in live jazz on the weekends — Almond is your third place. With 6 branches across Amman, there's always a cozy corner waiting for you.</p>
          <div className="flex flex-wrap gap-3">
            {branchNames.map((b) => (<span key={b} className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full">{b}</span>))}
          </div>
        </div>
        <div className="rounded-xl overflow-hidden shadow-xl"><img src={interiorImg} alt="Cozy Almond Coffee House interior" loading="lazy" width={1280} height={800} className="w-full h-80 object-cover" /></div>
      </div>
    </section>

    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">Book a Meeting Room</h2>
        <p className="text-primary-foreground/70 mb-8 max-w-md mx-auto">Private rooms with high-speed WiFi, projectors, and unlimited coffee. Perfect for your next team meeting.</p>
        <Link to="/locations" className="inline-flex items-center gap-2 bg-warm-gold text-espresso font-semibold px-8 py-3 rounded-lg hover:brightness-110 transition">Reserve Now</Link>
      </div>
    </section>
  </Layout>
);

/* ─── Menu Page ─── */
interface MenuItem { name: string; desc: string; price?: string; tag?: string; }

const coffeeItems: MenuItem[] = [
  { name: "Signature Almond Latte", desc: "Our house specialty with almond milk & a hint of vanilla", price: "4.5 JD" },
  { name: "Ethiopian V60 Pour-Over", desc: "Single-origin, fruity & floral notes, light roast", price: "5.0 JD" },
  { name: "Flat White", desc: "Double ristretto, velvety microfoam", price: "3.8 JD" },
  { name: "Spanish Latte", desc: "Espresso with sweetened condensed milk", price: "4.2 JD" },
  { name: "Unsweetened Matcha Latte", desc: "Ceremonial-grade matcha, oat milk", price: "5.0 JD", tag: "Matcha" },
  { name: "Strawberry Matcha", desc: "Matcha base with fresh strawberry purée", price: "5.5 JD", tag: "Matcha" },
  { name: "Cold Brew", desc: "18-hour steeped, smooth & bold", price: "4.0 JD" },
  { name: "Cortado", desc: "Equal parts espresso & steamed milk", price: "3.5 JD" },
];

const bakeryItems: MenuItem[] = [
  { name: "Salmon Cream Cheese Bagel", desc: "Smoked salmon, cream cheese, capers, red onion", price: "6.5 JD" },
  { name: "Turkey Sun-dried Tomato Sandwich", desc: "Roasted turkey, sun-dried tomato pesto, arugula", price: "5.8 JD" },
  { name: "Keto Almond Bread", desc: "Low-carb, high-protein almond flour bread", price: "3.0 JD", tag: "Keto" },
  { name: "Gluten-Free Banana Muffin", desc: "Moist, naturally sweetened with dates", price: "2.8 JD", tag: "GF" },
  { name: "Za'atar Croissant", desc: "Flaky croissant with za'atar & labneh", price: "2.5 JD" },
  { name: "Avocado Toast", desc: "Sourdough, smashed avocado, chili flakes, poached egg", price: "5.5 JD" },
];

const dessertItems: MenuItem[] = [
  { name: "Lotus Donut", desc: "Filled with Lotus spread, caramelised glaze", price: "3.0 JD" },
  { name: "Pecan Pie Slice", desc: "Classic American-style with toasted pecans", price: "4.0 JD" },
  { name: "Full Red Velvet Cake", desc: "Serves 8-10, cream cheese frosting", price: "28 JD" },
  { name: "Pistachio Baklava Cheesecake", desc: "A Jordanian-American fusion favourite", price: "32 JD" },
  { name: "Carrot Cake", desc: "Spiced, walnut-topped, cream cheese frosting", price: "4.0 JD" },
];

const MenuSection = ({ title, icon: Icon, items, image, imageAlt, reverse }: { title: string; icon: React.ElementType; items: MenuItem[]; image: string; imageAlt: string; reverse?: boolean }) => (
  <div className="grid md:grid-cols-2 gap-10 items-start">
    <div className={reverse ? "md:order-2" : ""}>
      <div className="flex items-center gap-3 mb-6"><Icon size={24} className="text-wood" /><h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">{title}</h2></div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.name} className="flex justify-between items-start gap-4 pb-4 border-b border-border last:border-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">{item.name}</span>
                {item.tag && <span className="text-[10px] uppercase tracking-wider font-semibold bg-matcha/10 text-matcha px-2 py-0.5 rounded-full">{item.tag}</span>}
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
            </div>
            {item.price && <span className="text-sm font-semibold text-wood whitespace-nowrap">{item.price}</span>}
          </div>
        ))}
      </div>
    </div>
    <div className={`rounded-xl overflow-hidden shadow-lg ${reverse ? "md:order-1" : ""}`}>
      <img src={image} alt={imageAlt} loading="lazy" className="w-full h-72 md:h-96 object-cover" />
    </div>
  </div>
);

const MenuPage = () => (
  <Layout>
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-warm-gold font-body text-sm uppercase tracking-[0.15em] mb-3">Our Menu</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">Crafted With Care</h1>
        </div>
        <div className="space-y-20">
          <MenuSection title="Coffee & Drinks" icon={Coffee} items={coffeeItems} image={matchaImg} imageAlt="Matcha Latte" />
          <MenuSection title="Bakery & Kitchen" icon={Sandwich} items={bakeryItems} image={bakeryImg} imageAlt="Fresh bakery" reverse />
          <MenuSection title="Desserts" icon={CakeSlice} items={dessertItems} image={dessertsImg} imageAlt="Desserts display" />
        </div>
      </div>
    </section>
  </Layout>
);

/* ─── Roastery Page ─── */
const stats = [
  { icon: Flame, label: "Roasted In-House", value: "100%" },
  { icon: Award, label: "SCA-Trained Staff", value: "12+" },
  { icon: Users, label: "Branches Across Amman", value: "6" },
  { icon: Heart, label: "Years of Craft", value: "10+" },
];

const RoasteryPage = () => (
  <Layout>
    <section className="relative min-h-[50vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={roasteryImg} alt="Coffee roasting" className="w-full h-full object-cover" width={1280} height={800} />
        <div className="absolute inset-0 bg-espresso/70" />
      </div>
      <div className="relative container mx-auto px-4 lg:px-8 text-center">
        <p className="text-almond font-body text-sm uppercase tracking-[0.2em] mb-3">Our Story</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">The Roastery & Bakery</h1>
        <p className="text-cream/70 max-w-lg mx-auto">From Marj El Hamam to every cup on your table — our Jordanian roots run deep.</p>
      </div>
    </section>

    <section className="py-12 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="text-center"><Icon size={28} className="mx-auto text-wood mb-2" /><p className="font-display text-2xl font-bold text-foreground">{value}</p><p className="text-sm text-muted-foreground">{label}</p></div>
        ))}
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">Rooted in Jordan, Inspired by the World</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>Almond Coffee House began with a simple belief: Amman deserves world-class specialty coffee — roasted fresh, right here at home. Our roastery in <strong className="text-foreground">Marj El Hamam</strong> is the heart of everything we do.</p>
            <p>Every batch is roasted by our SCA-certified team who source green beans from Ethiopia, Colombia, Guatemala, and beyond. We profile each origin to bring out its unique character — whether it's the fruity brightness of a Yirgacheffe or the chocolatey depth of a Huila.</p>
            <p>Our in-house bakery follows the same philosophy: fresh, handcrafted, daily. From golden za'atar croissants to keto-friendly almond breads, everything is baked from scratch in our Marj El Hamam facility and delivered to all 6 branches every morning.</p>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden shadow-xl"><img src={bakeryImg} alt="Almond Bakery" loading="lazy" width={1280} height={800} className="w-full h-80 object-cover" /></div>
      </div>
    </section>

    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground mb-10">What We Stand For</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[{ title: "Quality First", desc: "SCA standards at every step — from green bean selection to your cup." }, { title: "Community", desc: "A space for artists, students, entrepreneurs, and dreamers to gather." }, { title: "Jordanian Pride", desc: "Proudly local. Everything roasted and baked in Amman." }].map((v) => (
            <div key={v.title} className="text-left md:text-center"><h3 className="font-display text-lg font-semibold text-primary-foreground mb-2">{v.title}</h3><p className="text-primary-foreground/70 text-sm">{v.desc}</p></div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

/* ─── Locations Page ─── */
const branches = [
  { name: "Mecca Street", address: "Zaal Abu Tayee St, Mecca Street", phone: "+962 6 XXX XXXX", features: ["WiFi", "Outdoor", "Meeting Room"] },
  { name: "Rabiyeh", address: "Al Rabiyeh, near Cozmo", phone: "+962 6 XXX XXXX", features: ["WiFi", "Outdoor"] },
  { name: "Khalda", address: "Khalda, near Safeway", phone: "+962 6 XXX XXXX", features: ["WiFi", "Meeting Room"] },
  { name: "8th Circle", address: "8th Circle, near Taj Mall", phone: "+962 6 XXX XXXX", features: ["WiFi", "Outdoor", "Live Jazz"] },
  { name: "City Mall", address: "City Mall, King Abdullah II St", phone: "+962 6 XXX XXXX", features: ["WiFi"] },
  { name: "University Street", address: "University of Jordan St", phone: "+962 6 XXX XXXX", features: ["WiFi", "Study Area"] },
];

const LocationsPage = () => (
  <Layout>
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-warm-gold font-body text-sm uppercase tracking-[0.15em] mb-3">Our Branches</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">6 Locations Across Amman</h1>
          <p className="text-muted-foreground max-w-md mx-auto">Open daily, 7:00 AM – 12:00 AM. Find the Almond nearest you.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {branches.map((b) => (
            <div key={b.name} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{b.name}</h3>
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <div className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0 text-wood" /><span>{b.address}</span></div>
                <div className="flex items-center gap-2"><Clock size={14} className="shrink-0 text-wood" /><span>7:00 AM – 12:00 AM</span></div>
                <div className="flex items-center gap-2"><Phone size={14} className="shrink-0 text-wood" /><span>{b.phone}</span></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {b.features.map((f) => (<span key={f} className="text-[11px] uppercase tracking-wider font-medium bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full">{f}</span>))}
              </div>
            </div>
          ))}
        </div>
        <div className="bg-primary rounded-2xl p-10 md:p-16 text-center">
          <Users size={40} className="mx-auto text-warm-gold mb-4" />
          <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">Book a Meeting Room</h2>
          <p className="text-primary-foreground/70 max-w-md mx-auto mb-8">Private, fully-equipped meeting rooms with unlimited coffee, high-speed WiFi, and a projector. Available at select branches.</p>
          <a href="https://instagram.com/almondcoffeehouse" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-warm-gold text-espresso font-semibold px-8 py-3 rounded-lg hover:brightness-110 transition">Contact Us to Book</a>
        </div>
      </div>
    </section>
  </Layout>
);

/* ─── Exports ─── */
export { HomePage, MenuPage, RoasteryPage, LocationsPage };
export default HomePage;
