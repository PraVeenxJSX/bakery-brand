import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Coffee, Star, Heart, ArrowRight, Menu, X, Instagram, ChefHat } from 'lucide-react';
import './App.scss';

// --- ANIMATIONS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const floatAnim = {
  animate: {
    y: [0, -20, 0],
    rotate: [0, 5, -5, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
  }
};

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <div className="logo">SUGAR <span className="amp">&</span> SAGE</div>
        
        <div className="nav-links desktop-only">
          <a href="#menu">Menu</a>
          <a href="#about">Our Craft</a>
          <a href="#location">Visit Us</a>
          <button className="btn-cart">
            <ShoppingBag size={20} /> <span>Cart (0)</span>
          </button>
        </div>

        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} color="#5D4037" /> : <Menu size={28} color="#5D4037" />}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ clipPath: "circle(0% at 100% 0)" }}
            animate={{ clipPath: "circle(150% at 100% 0)" }}
            exit={{ clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.5 }}
            className="mobile-menu"
          >
            <div className="menu-content">
              {['Menu', 'Our Craft', 'Locations', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)}>{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const rotateCroissant = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-content container">
        <motion.div style={{ y: yText }} className="text-block">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="tagline">
            EST. 2024 • ARTISAN BAKERY
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Baked with <br /><span className="script-font">Soul & Butter.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.5 }}
          >
            Organic flour, french butter, and 48-hour fermentation. 
            Experience the crunch that changed the city.
          </motion.p>
          <motion.button whileHover={{ scale: 1.05 }} className="btn-primary">
            ORDER ONLINE
          </motion.button>
        </motion.div>

        <div className="visual-block">
          {/* Main Hero Image */}
          <div className="circle-bg"></div>
          <motion.img 
            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop" 
            alt="Croissant" 
            className="hero-img main"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          />
          {/* Floating Elements */}
          <motion.img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000&auto=format&fit=crop" 
            className="hero-img float-1"
            variants={floatAnim} animate="animate"
            alt="Bread"
          />
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ title, price, img, tag }) => (
  <motion.div 
    variants={fadeInUp}
    whileHover={{ y: -10 }}
    className="product-card"
  >
    <div className="img-wrapper">
      <img src={img} alt={title} />
      {tag && <span className="tag">{tag}</span>}
      <button className="add-btn"><ShoppingBag size={18} /></button>
    </div>
    <div className="info">
      <div className="top">
        <h3>{title}</h3>
        <span className="price">${price}</span>
      </div>
      <div className="rating">
        <Star size={14} fill="#D4AF37" color="#D4AF37"/>
        <Star size={14} fill="#D4AF37" color="#D4AF37"/>
        <Star size={14} fill="#D4AF37" color="#D4AF37"/>
        <Star size={14} fill="#D4AF37" color="#D4AF37"/>
        <Star size={14} fill="#D4AF37" color="#D4AF37"/>
      </div>
    </div>
  </motion.div>
);

const BestSellers = () => {
  const products = [
    { title: "Pain au Chocolat", price: "4.50", tag: "Hot", img: "https://images.unsplash.com/photo-1548149867-b5084928e5a7?q=80&w=2070&auto=format&fit=crop" },
    { title: "Sourdough Loaf", price: "8.00", tag: "Vegan", img: "https://images.unsplash.com/photo-1585478479636-1928098d6a89?q=80&w=2072&auto=format&fit=crop" },
    { title: "Berry Danish", price: "5.25", tag: null, img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1974&auto=format&fit=crop" },
  ];

  return (
    <section id="menu" className="bestsellers">
      <div className="container">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} 
          className="section-header center"
        >
          <h2 className="section-title">Fresh from the <span className="accent">Oven</span></h2>
          <p>Hand-laminated daily. When they're gone, they're gone.</p>
        </motion.div>

        <motion.div 
          className="product-grid"
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {products.map((p, i) => <ProductCard key={i} {...p} />)}
        </motion.div>
      </div>
    </section>
  );
};

const FeatureSection = () => (
  <section id="about" className="feature-section">
    <div className="container feature-grid">
      <div className="text-side">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <div className="icon-box"><ChefHat size={32} /></div>
          <h2>The 48-Hour <span className="script-font">Secret</span></h2>
          <p>
            Great bread waits for no one, but it takes time to create. Our signature sourdough starter, "The Mother," has been alive since 2015. 
            We ferment every loaf for 48 hours to unlock complex flavors and perfect texture.
          </p>
          <ul className="perks">
            <li><Heart size={16} /> 100% Organic Wheat</li>
            <li><Heart size={16} /> French AOP Butter</li>
            <li><Heart size={16} /> Zero Preservatives</li>
          </ul>
          <button className="btn-outline">READ OUR STORY</button>
        </motion.div>
      </div>
      <div className="image-side">
        <motion.img 
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
          alt="Baker Hands"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
        <div className="badge">
          <span>100%</span>
          <small>Handmade</small>
        </div>
      </div>
    </div>
  </section>
);

const Newsletter = () => (
  <section className="newsletter">
    <div className="container">
      <motion.div 
        className="newsletter-box"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Wake up to the smell of <br/>fresh bread.</h2>
        <p>Join our club for weekly specials and a free croissant on your birthday.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email address" />
          <button type="submit">SUBSCRIBE</button>
        </form>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="container footer-inner">
      <div className="col">
        <div className="logo">SUGAR & SAGE</div>
        <p>Baking the world a better place, one crumb at a time.</p>
      </div>
      <div className="col links">
        <h4>Explore</h4>
        <a href="#">Menu</a>
        <a href="#">Wholesale</a>
        <a href="#">Careers</a>
      </div>
      <div className="col contact">
        <h4>Visit</h4>
        <p>123 Baker St, Suite 100</p>
        <p>hello@sugarandsage.com</p>
        <div className="socials">
          <Instagram size={20} />
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <BestSellers />
      <FeatureSection />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;