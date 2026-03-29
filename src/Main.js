import React, { useState, useEffect } from 'react';
import { 
  PlusSquare, 
  Menu, 
  X, 
  Stethoscope, 
  Baby, 
  Activity, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronUp,
  CheckCircle2,
  Clock,
  Truck
} from 'lucide-react';

// --- Reusable UI Components ---

const NavLink = ({ href, children, onClick, mobile }) => {
  const baseClass = mobile 
    ? "block text-lg font-medium text-slate-700 hover:text-sky-600 py-3 border-b border-slate-50 transition-colors"
    : "relative font-medium text-slate-600 hover:text-sky-600 transition-colors after:content-[''] after:absolute after:w-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-sky-600 hover:after:w-full after:transition-all";
  
  return (
    <a href={href} onClick={onClick} className={baseClass}>
      {children}
    </a>
  );
};

const DoctorCard = ({ name, specialty, description, icon: Icon, tags }) => (
  <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:translate-y-[-5px] transition-all duration-300 group hover:bg-sky-600">
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
      <div className="w-24 h-24 bg-sky-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors">
        <Icon className="w-10 h-10 text-sky-600 group-hover:text-white" />
      </div>
      <div>
        <h4 className="text-2xl font-bold text-slate-900 group-hover:text-white transition-colors">{name}</h4>
        <p className="text-sky-600 font-bold mb-3 group-hover:text-sky-100 transition-colors">{specialty}</p>
        <p className="text-slate-500 mb-4 italic group-hover:text-sky-50 transition-colors">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-white/50 text-xs rounded-full group-hover:bg-white/10 group-hover:text-white transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ServiceCard = ({ icon: Icon, title, description, colorClass }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-50">
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${colorClass}`}>
      <Icon className="w-7 h-7" />
    </div>
    <h5 className="text-xl font-bold mb-2">{title}</h5>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
);

const OfferCard = ({ title, sub, price, features, featured }) => (
  <div className={`p-8 rounded-3xl border transition-all ${
    featured 
    ? "bg-sky-500 scale-105 shadow-2xl border-white/20 text-white" 
    : "bg-white/10 backdrop-blur-md border-white/20 text-white"
  }`}>
    <h6 className="text-2xl font-bold mb-2">{title}</h6>
    <p className={`${featured ? "text-sky-100" : "text-sky-200"} text-sm mb-6 italic`}>{sub}</p>
    <div className="text-3xl font-bold mb-8">{price}</div>
    <ul className="space-y-3 text-left w-full mb-8 text-sm">
      {features.map(f => (
        <li key={f} className="flex items-center gap-2">
          <CheckCircle2 className={`w-4 h-4 ${featured ? "text-emerald-300" : "text-sky-400"}`} />
          {f}
        </li>
      ))}
    </ul>
    <a href="#contact" className={`block w-full py-3 rounded-xl font-bold text-center transition ${
      featured ? "bg-slate-900 text-white hover:bg-slate-800" : "bg-white text-sky-600 hover:bg-sky-50"
    }`}>
      Book Now
    </a>
  </div>
);

// --- Main Application Component ---

export default function Main() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('success');
    e.target.reset();
    setTimeout(() => setFormStatus(null), 5000);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-['Inter']">
      
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center gap-2 cursor-pointer group" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="bg-sky-600 p-2 rounded-lg group-hover:bg-sky-700 transition-colors">
                <PlusSquare className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Care<span className="text-sky-600">Point</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8 items-center">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#specialists">Specialists</NavLink>
              <NavLink href="#services">Services</NavLink>
              <NavLink href="#offers">Offers</NavLink>
              <a href="#contact" className="bg-sky-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-sky-700 transition shadow-lg shadow-sky-200">
                Book Appointment
              </a>
            </div>

            {/* Mobile Menu Trigger */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl md:hidden transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="flex flex-col p-6 space-y-2">
            <NavLink href="#home" mobile onClick={closeMenu}>Home</NavLink>
            <NavLink href="#specialists" mobile onClick={closeMenu}>Specialists</NavLink>
            <NavLink href="#services" mobile onClick={closeMenu}>Services</NavLink>
            <NavLink href="#offers" mobile onClick={closeMenu}>Offers</NavLink>
            <a 
              href="#contact" 
              onClick={closeMenu}
              className="mt-4 block bg-sky-600 text-white px-6 py-4 rounded-xl font-bold text-center"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-sky-50 to-indigo-50 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8 animate-in fade-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                </span>
                High Standards of Care
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
                Expert Care for Your <span className="text-sky-600 italic">Entire Family.</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                CarePoint Hospital combines state-of-the-art medical technology with compassionate care for Gynaecology and General Medicine.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="px-8 py-4 bg-sky-600 text-white rounded-xl font-bold shadow-xl shadow-sky-200 hover:bg-sky-700 transition transform hover:scale-105">
                  Consult a Doctor
                </a>
                <a href="#services" className="px-8 py-4 bg-white text-sky-600 border border-sky-100 rounded-xl font-bold hover:bg-sky-50 transition">
                  View Services
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative bg-white p-4 rounded-[2.5rem] shadow-2xl border border-white/50 rotate-2">
                <div className="w-full aspect-square bg-slate-100 rounded-[2rem] flex items-center justify-center overflow-hidden">
                   <Activity size={120} className="text-sky-200" />
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 flex items-center gap-4 animate-bounce">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Patient Satisfaction</p>
                  <p className="text-lg font-bold text-slate-900">99.2% Positive</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialists Section */}
      <section id="specialists" className="py-32 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-sky-600 font-bold tracking-widest uppercase text-sm">Meet Our Medical Team</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900">Experienced Specialists</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <DoctorCard 
              name="Dr. Sai Deepthi"
              specialty="Gynaecology Specialist"
              description="Dedicated to providing compassionate maternity care and advanced surgical solutions for women's wellness."
              icon={Baby}
              tags={["MBBS, MS", "12+ Years Exp", "High-Risk Pregnancy"]}
            />
            <DoctorCard 
              name="Dr. Chandra Kiran"
              specialty="General Medicine & Diabetology"
              description="Expertise in managing metabolic disorders, chronic health issues, and preventive family medicine."
              icon={Stethoscope}
              tags={["MBBS, MD", "15+ Years Exp", "Diabetes Expert"]}
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-4">Comprehensive Healthcare</h3>
              <p className="text-slate-500 max-w-lg text-lg">We offer a wide range of medical services to ensure your family's health is always monitored.</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white p-4 rounded-2xl flex items-center gap-3 shadow-sm">
                <Clock className="text-sky-500 w-5 h-5" />
                <span className="font-bold text-sm">24/7 Care</span>
              </div>
              <div className="bg-white p-4 rounded-2xl flex items-center gap-3 shadow-sm">
                <Truck className="text-sky-500 w-5 h-5" />
                <span className="font-bold text-sm">Ambulance</span>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={Baby}
              title="Maternity Care"
              description="Complete support from early pregnancy to post-delivery care with expert Gynaecologists."
              colorClass="bg-pink-50 text-pink-500"
            />
            <ServiceCard 
              icon={Stethoscope}
              title="General Wellness"
              description="Routine health check-ups and treatment for acute illnesses like fever, cough, and infections."
              colorClass="bg-sky-50 text-sky-500"
            />
            <ServiceCard 
              icon={Activity}
              title="Diabetes Management"
              description="Customized treatment plans for Type 1 & Type 2 diabetes to prevent long-term complications."
              colorClass="bg-emerald-50 text-emerald-500"
            />
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section id="offers" className="py-32 bg-sky-900 scroll-mt-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] aspect-square bg-white rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[30%] aspect-square bg-sky-400 rounded-full blur-[80px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <h3 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">Exclusive Health Offers</h3>
            <p className="text-sky-200">Quality healthcare shouldn't be expensive. Choose our budget-friendly checkups.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <OfferCard 
              title="Women's Health"
              sub="Recommended by Dr. Sai Deepthi"
              price="₹1,499"
              features={["Full Gynic Scan", "Thyroid Profile", "Vitamin D Test", "Physician Review"]}
            />
            <OfferCard 
              featured
              title="Diabetes Control"
              sub="Recommended by Dr. Chandra Kiran"
              price="₹899"
              features={["HbA1c Test", "Fasting Glucose", "Kidney Function", "Diabetic Consultation"]}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div>
                <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Start Your Journey To Better Health</h3>
                <p className="text-slate-500 text-lg">Our team is ready to assist you. Fill out the form or use our contact details to reach us instantly.</p>
              </div>
              <div className="space-y-6">
                {[
                  { icon: MapPin, label: "Location", val: "123 Medical Hub, City Center" },
                  { icon: Phone, label: "Phone", val: "+91 98765 43210" },
                  { icon: Mail, label: "Email", val: "care@hospital.com" }
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-400">{label}</p>
                      <p className="text-lg font-bold text-slate-900">{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 p-8 sm:p-12 rounded-[2.5rem] border border-slate-100 shadow-xl">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                    <input required type="text" className="w-full px-5 py-4 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none" placeholder="Enter name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Mobile</label>
                    <input required type="tel" className="w-full px-5 py-4 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none" placeholder="+91" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Specialist</label>
                  <select required className="w-full px-5 py-4 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none appearance-none">
                    <option value="">Select Doctor</option>
                    <option>Dr. Sai Deepthi (Gynic)</option>
                    <option>Dr. Chandra Kiran (General/Diabetic)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea rows="4" className="w-full px-5 py-4 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full py-4 bg-sky-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-sky-200 hover:bg-sky-700 transition transform hover:-translate-y-1">
                  Book Free Consultation
                </button>
                {formStatus === 'success' && (
                  <div className="p-4 bg-emerald-50 text-emerald-600 font-bold rounded-xl text-center flex items-center justify-center gap-2 animate-bounce">
                    <CheckCircle2 size={20} /> Success! We'll call you shortly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-16 text-slate-500 text-center border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center gap-6 mb-10">
            <div className="bg-sky-600 p-2 rounded-lg">
                <PlusSquare className="text-white w-8 h-8" />
            </div>
            <p className="max-w-md mx-auto text-lg text-slate-400">Trusted healthcare for Gynaecology and Diabetology in the heart of the city.</p>
          </div>
          <p className="text-sm">&copy; 2024 CarePoint Hospital. All rights reserved.</p>
        </div>
      </footer>

      {/* Back to Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-sky-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-sky-700 transition-all duration-300 transform ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <ChevronUp size={24} />
      </button>

    </div>
  );
}