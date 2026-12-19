import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, MapPin, Star, ShieldCheck, Clock3, CalendarDays, Wrench, Zap, Sparkles, Snowflake, Paintbrush, Hammer, Menu, X, CheckCircle2, ChevronDown } from "lucide-react";

const categories = [
  { name: "All services", icon: Sparkles }, { name: "Plumbing", icon: Wrench },
  { name: "Electrical", icon: Zap }, { name: "Cleaning", icon: Sparkles },
  { name: "AC repair", icon: Snowflake }, { name: "Painting", icon: Paintbrush },
  { name: "Carpentry", icon: Hammer }
];

const services = [
  { id: 1, name: "Home plumbing", category: "Plumbing", provider: "Ravi Kumar", role: "Verified plumber", price: 499, rating: 4.9, reviews: 128, color: "blue", initials: "RK", image: "🚿", description: "Tap repairs, pipe leaks and bathroom fittings." },
  { id: 2, name: "Electrical repair", category: "Electrical", provider: "Suresh Electricals", role: "Licensed electrician", price: 399, rating: 4.8, reviews: 96, color: "yellow", initials: "SE", image: "💡", description: "Switches, wiring checks and fan installation." },
  { id: 3, name: "Deep home cleaning", category: "Cleaning", provider: "CleanNest Team", role: "Home cleaning experts", price: 899, rating: 4.9, reviews: 214, color: "green", initials: "CN", image: "🧹", description: "Detailed cleaning for kitchens and living spaces." },
  { id: 4, name: "AC service & repair", category: "AC repair", provider: "CoolCare Services", role: "AC service specialist", price: 599, rating: 4.7, reviews: 83, color: "purple", initials: "CC", image: "❄️", description: "AC inspection, filter cleaning and basic servicing." },
  { id: 5, name: "Interior painting", category: "Painting", provider: "Sai Paint Works", role: "Painting professional", price: 699, rating: 4.8, reviews: 71, color: "orange", initials: "SP", image: "🖌️", description: "Wall touch-ups, repainting and consultation." },
  { id: 6, name: "Furniture repairs", category: "Carpentry", provider: "WoodCraft Ravi", role: "Carpentry specialist", price: 449, rating: 4.8, reviews: 58, color: "pink", initials: "WR", image: "🪚", description: "Door, hinge, shelf and furniture repairs." }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All services");
  const [search, setSearch] = useState("");
  const [booking, setBooking] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [location, setLocation] = useState("Vijayawada");

  const filteredServices = useMemo(() => services.filter(service => {
    const categoryMatch = activeCategory === "All services" || service.category === activeCategory;
    const term = search.trim().toLowerCase();
    const searchMatch = !term || [service.name, service.category, service.provider, service.description].some(value => value.toLowerCase().includes(term));
    return categoryMatch && searchMatch;
  }), [activeCategory, search]);

  const closeBooking = () => { setBooking(null); setSubmitted(false); };
  const handleBooking = event => { event.preventDefault(); setSubmitted(true); };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">s<span>.</span></span><span>serveease</span></a>
      <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
        <a className="nav-active" href="#services" onClick={() => setMobileMenu(false)}>Explore services</a>
        <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
        <a href="#why-serveease" onClick={() => setMobileMenu(false)}>Why ServeEase</a>
      </nav>
      <div className="header-actions">
        <button className="location-button" onClick={() => setLocation(location === "Vijayawada" ? "Paritala" : "Vijayawada")}><MapPin size={16}/><span>{location}</span><ChevronDown size={14}/></button>
        <a className="provider-link" href="#provider">Become a provider <ArrowUpRight size={15}/></a>
      </div>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> YOUR NEIGHBOURHOOD, SORTED</div>
          <h1>Good help is<br/>closer than <em>you think.</em></h1>
          <p className="hero-description">From quick fixes to home care, find reliable local professionals who make your day a little easier.</p>
          <div className="search-panel">
            <div className="search-field"><Search size={19}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="What service do you need?" aria-label="Search services"/></div>
            <button className="search-button" onClick={() => document.getElementById("services").scrollIntoView({behavior:"smooth"})}>Find a service <ArrowRight size={17}/></button>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>RK</span><span>SK</span><span>AM</span><span>+</span></div><p><strong>Local professionals.</strong><br/>Helpful hands, right around you.</p></div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-circle"><span className="art-spark">✳</span><div className="art-person">🧑‍🔧</div></div>
          <div className="floating-card card-top"><span className="float-icon green-bg"><ShieldCheck size={18}/></span><span><strong>Trusted professionals</strong><small>Verified service partners</small></span></div>
          <div className="floating-card card-bottom"><span className="float-icon yellow-bg"><Clock3 size={18}/></span><span><strong>At your convenience</strong><small>Book a time that works</small></span></div>
          <span className="art-star star-a">✳</span><span className="art-star star-b">✦</span>
        </div>
      </section>

      <section className="trust-strip" id="why-serveease">
        <div><ShieldCheck/><span><strong>Verified providers</strong><small>Profiles reviewed for trust</small></span></div>
        <div><CalendarDays/><span><strong>Simple booking</strong><small>Choose a time that suits you</small></span></div>
        <div><Star/><span><strong>Rated by customers</strong><small>Make informed choices</small></span></div>
        <div><Clock3/><span><strong>Clear updates</strong><small>Know your booking status</small></span></div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading"><div><div className="eyebrow">FIND YOUR FIX</div><h2>What can we help<br className="mobile-break"/> you with?</h2></div><p>Everyday help from people who know<br/>their craft and your neighbourhood.</p></div>
        <div className="category-list" aria-label="Filter by service category">
          {categories.map(({name,icon:Icon}) => <button key={name} className={activeCategory === name ? "category-chip selected" : "category-chip"} onClick={() => setActiveCategory(name)}><Icon size={16}/>{name}</button>)}
        </div>
        <div className="results-line"><span>{filteredServices.length} services to explore</span><span className="sort-label">Popular near you <ChevronDown size={14}/></span></div>
        {filteredServices.length ? <div className="service-grid">
          {filteredServices.map(service => <article className="service-card" key={service.id}>
            <div className={`service-visual ${service.color}`}><span className="service-emoji">{service.image}</span><span className="verified-pill"><ShieldCheck size={13}/> Verified</span><button className="card-arrow" aria-label={`Book ${service.name}`} onClick={() => setBooking(service)}><ArrowUpRight size={18}/></button></div>
            <div className="service-content">
              <div className="service-meta"><span>{service.category}</span><span className="rating"><Star size={13} fill="currentColor"/> {service.rating} <small>({service.reviews})</small></span></div>
              <h3>{service.name}</h3><p className="service-description">{service.description}</p>
              <div className="provider-row"><span className={`provider-avatar ${service.color}`}>{service.initials}</span><span><strong>{service.provider}</strong><small>{service.role}</small></span></div>
              <div className="card-footer"><span className="price">₹{service.price}<small> / starting</small></span><button onClick={() => setBooking(service)}>Book now <ArrowRight size={15}/></button></div>
            </div>
          </article>)}
        </div> : <div className="empty-state"><Search size={28}/><h3>No matching services</h3><p>Try another search or choose a different category.</p><button onClick={() => {setSearch("");setActiveCategory("All services");}}>Clear filters</button></div>}
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-intro"><div className="eyebrow">NO FUSS. JUST GOOD SERVICE.</div><h2>Getting help<br/>is now the <em>easy part.</em></h2><p>A few simple steps stand between you and a job well done.</p></div>
        <div className="steps">
          <div className="step"><span className="step-number">01</span><div className="step-icon"><Search/></div><h3>Find your service</h3><p>Browse local services and choose what you need.</p></div>
          <div className="step"><span className="step-number">02</span><div className="step-icon"><CalendarDays/></div><h3>Request a booking</h3><p>Share your details and preferred appointment time.</p></div>
          <div className="step"><span className="step-number">03</span><div className="step-icon"><CheckCircle2/></div><h3>Get it taken care of</h3><p>Track the request and hear back from your provider.</p></div>
        </div>
      </section>

      <section className="provider-banner" id="provider">
        <div><div className="eyebrow">FOR LOCAL PROFESSIONALS</div><h2>Your skills deserve<br/>to be <em>discovered.</em></h2><p>Grow your local reach and connect with customers looking for your expertise.</p></div>
        <a href="mailto:hello@serveease.example?subject=Become%20a%20ServeEase%20provider">Join as a provider <ArrowUpRight size={17}/></a><span className="banner-decoration">✳</span>
      </section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">s<span>.</span></span><span>serveease</span></a><p>Making local help feel a little more human.</p><span>© 2026 ServeEase. Frontend demo.</span></footer>

    {booking && <div className="modal-backdrop" role="presentation" onMouseDown={e => {if(e.target === e.currentTarget) closeBooking();}}>
      <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close" onClick={closeBooking} aria-label="Close booking"><X/></button>
        {submitted ? <div className="success-state"><span className="success-icon"><CheckCircle2 size={34}/></span><div className="eyebrow">DEMO REQUEST CAPTURED</div><h2>You're one step closer.</h2><p>Your sample request for <strong>{booking.name}</strong> has been captured on this page. Backend booking integration is not connected yet.</p><button className="primary-button" onClick={closeBooking}>Back to services <ArrowRight size={16}/></button></div> :
          <><div className="eyebrow">BOOK A LOCAL PROFESSIONAL</div><h2 id="booking-title">Request a service</h2><p className="modal-subtitle">You're booking <strong>{booking.name}</strong> with {booking.provider}.</p>
            <form onSubmit={handleBooking} className="booking-form">
              <label>Your name<input required placeholder="Enter your full name"/></label>
              <label>Phone number<input required type="tel" pattern="[0-9+() -]{8,16}" placeholder="Enter your phone number"/></label>
              <label>Preferred date<input required type="date" min={new Date().toISOString().split("T")[0]}/></label>
              <label>Short description<textarea rows="3" placeholder="Tell the provider what you need..."/></label>
              <div className="booking-total"><span>Starting price</span><strong>₹{booking.price}</strong></div>
              <button className="primary-button" type="submit">Continue with request <ArrowRight size={16}/></button>
              <small className="demo-note">Demo only — no payment or real booking will be made.</small>
            </form></>}
      </div>
    </div>}
  </div>;
}