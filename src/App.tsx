import { motion } from 'motion/react';
import { 
  Scale, 
  Code2, 
  Briefcase, 
  Globe, 
  MapPin, 
  Phone, 
  Linkedin, 
  Star, 
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { cn } from './lib/utils';

const services = [
  {
    title: "Αστικό Δίκαιο",
    description: "Ολοκληρωμένη υποστήριξη σε υποθέσεις οικογενειακού, κληρονομικού και ενοχικού δικαίου.",
    icon: Scale,
  },
  {
    title: "Εταιρική Διαχείριση",
    description: "Στρατηγική νομική καθοδήγηση για επιχειρήσεις, από τη σύσταση έως την καθημερινή λειτουργία.",
    icon: Briefcase,
  },
  {
    title: "Ψηφιακό Δίκαιο",
    description: "Εξειδίκευση σε θέματα GDPR, ηλεκτρονικού εμπορίου και πνευματικής ιδιοκτησίας στο διαδίκτυο.",
    icon: Globe,
  },
  {
    title: "Συμβουλευτική",
    description: "Προληπτική νομική συμβουλευτική για την αποφυγή δικαστικών εμπλοκών και τη διασφάλιση συμφερόντων.",
    icon: ShieldCheck,
  }
];

const reviews = [
  {
    name: "Γιώργος Π.",
    text: "Άριστος δικηγόρος, εξαιρετικά ενημερωμένος και πάνω από όλα άνθρωπος. Με βοήθησε σε μια δύσκολη υπόθεση με απόλυτη επιτυχία.",
    rating: 5
  },
  {
    name: "Ελένη Μ.",
    text: "Επαγγελματισμός και συνέπεια. Η ψηφιακή του προσέγγιση κάνει τη διαδικασία πολύ πιο εύκολη για εμάς τους πελάτες.",
    rating: 5
  },
  {
    name: "Νίκος Κ.",
    text: "Σύγχρονη ματιά στη νομική επιστήμη. Κατανοεί πλήρως τις ανάγκες των tech επιχειρήσεων.",
    rating: 4.8
  }
];

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-cyan/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-navy/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-cyan rounded-lg flex items-center justify-center">
              <Scale className="text-brand-navy w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              ΙΩΑΝΝΗΣ <span className="text-brand-cyan">ΜΕΡΤΖΑΝΗΣ</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#services" className="hover:text-brand-cyan transition-colors">Υπηρεσίες</a>
            <a href="#spotlight" className="hover:text-brand-cyan transition-colors">Law & Code</a>
            <a href="#reviews" className="hover:text-brand-cyan transition-colors">Κριτικές</a>
            <a 
              href="tel:+302100000000" 
              className="px-5 py-2.5 bg-brand-cyan/10 text-brand-cyan rounded-full border border-brand-cyan/20 hover:bg-brand-cyan/20 transition-all"
            >
              Άμεση Κλήση
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-cyan/30 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[128px]" />
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" /> Digital Attorney
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-white">
              Η Νομική Επιστήμη συναντά την <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue">Ψηφιακή Καινοτομία</span>.
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
              Εξειδικευμένες νομικές υπηρεσίες στη Νέα Σμύρνη με έμφαση στη συνέπεια, την αποτελεσματικότητα και την τεχνολογική υπεροχή.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#services" 
                className="px-8 py-4 bg-brand-cyan text-brand-navy font-bold rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center gap-2"
              >
                Οι Υπηρεσίες μας <ChevronRight className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com" 
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center gap-2"
              >
                LinkedIn <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative group">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Office" 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
              
              {/* Floating Tech Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-8 right-8 p-6 bg-brand-slate/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-cyan/20 rounded-xl flex items-center justify-center">
                    <Code2 className="text-brand-cyan w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Law & Code</h3>
                    <p className="text-sm text-slate-400">Bridging the gap between law and technology.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-brand-slate/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Εξειδικευμένες Υπηρεσίες</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Σύγχρονες νομικές λύσεις προσαρμοσμένες στις απαιτήσεις της ψηφιακής εποχής.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-brand-navy border border-white/5 rounded-2xl hover:border-brand-cyan/30 transition-all group"
              >
                <div className="w-14 h-14 bg-brand-cyan/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-cyan/10 transition-colors">
                  <service.icon className="text-brand-cyan w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight Section */}
      <section id="spotlight" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-brand-slate to-brand-navy p-12 rounded-[2rem] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <Code2 className="w-64 h-64 text-brand-cyan" />
            </div>
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Law & Code Spotlight</h2>
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                  Ως δημιουργός του <span className="text-brand-cyan font-bold">MySolon.gr</span> και με ενεργή ενασχόληση στον προγραμματισμό, ο Ιωάννης Μερτζάνης συνδυάζει τη νομική αυστηρότητα με την τεχνολογική αντίληψη.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Βαθιά γνώση των αναγκών των tech επιχειρήσεων",
                    "Αυτοματοποίηση νομικών διαδικασιών",
                    "Συμβουλευτική για startups και ψηφιακά προϊόντα"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-400">
                      <div className="w-5 h-5 rounded-full bg-brand-cyan/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-brand-cyan" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <a 
                  href="https://mysolon.gr" 
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-brand-cyan font-bold hover:underline"
                >
                  Επισκεφθείτε το MySolon.gr <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="text-3xl font-bold text-brand-cyan mb-1">10+</div>
                    <div className="text-sm text-slate-400">Χρόνια Εμπειρίας</div>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="text-3xl font-bold text-brand-cyan mb-1">500+</div>
                    <div className="text-sm text-slate-400">Υποθέσεις</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="text-3xl font-bold text-brand-cyan mb-1">100%</div>
                    <div className="text-sm text-slate-400">Ψηφιακή Διαχείριση</div>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="text-3xl font-bold text-brand-cyan mb-1">4.8/5</div>
                    <div className="text-sm text-slate-400">Google Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6 bg-brand-slate/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Τι λένε οι πελάτες μας</h2>
              <p className="text-slate-400">Η εμπιστοσύνη σας είναι η μεγαλύτερη επιτυχία μας.</p>
            </div>
            <div className="flex items-center gap-4 px-6 py-3 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-xl font-bold text-white">4.8/5</span>
              <span className="text-slate-500 text-sm">Google Reviews</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-brand-navy border border-white/5 rounded-3xl relative"
              >
                <div className="flex gap-1 text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("w-4 h-4", i >= Math.floor(review.rating) ? "text-slate-600" : "fill-current")} />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-cyan/20 flex items-center justify-center text-brand-cyan font-bold">
                    {review.name[0]}
                  </div>
                  <span className="font-bold text-white">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="pt-24 pb-12 px-6 bg-brand-navy border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-brand-cyan rounded-lg flex items-center justify-center">
                  <Scale className="text-brand-navy w-6 h-6" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white uppercase">
                  ΙΩΑΝΝΗΣ <span className="text-brand-cyan">ΜΕΡΤΖΑΝΗΣ</span>
                </span>
              </div>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Σύγχρονο δικηγορικό γραφείο στη Νέα Σμύρνη. Συνδυάζουμε την παράδοση της νομικής επιστήμης με τα εργαλεία του μέλλοντος.
              </p>
              <div className="flex gap-4">
                <a href="https://linkedin.com" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-cyan/20 hover:text-brand-cyan transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="tel:+302100000000" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-cyan/20 hover:text-brand-cyan transition-all">
                  <Phone className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Επικοινωνία</h4>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="text-brand-cyan w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Διεύθυνση</div>
                      <div className="text-slate-400 text-sm">Ιωνίας 53, Νέα Σμύρνη, 171 21</div>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="text-brand-cyan w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Τηλέφωνο</div>
                      <div className="text-slate-400 text-sm">+30 210 93 00 000</div>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="h-64 rounded-2xl overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3146.543210!2d23.712345!3d37.945678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDU2JzQ0LjQiTiAyM8KwNDInNDQuNCJF!5e0!3m2!1sel!2sgr!4v1600000000000!5m2!1sel!2sgr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
            <div>© {new Date().getFullYear()} Ιωάννης Μερτζάνης. All rights reserved.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Πολιτική Απορρήτου</a>
              <a href="#" className="hover:text-white transition-colors">Όροι Χρήσης</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
