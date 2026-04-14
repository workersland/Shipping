import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Ship, Plane, Truck, ArrowRight, Shield, Clock, Globe, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000',
    tag: 'New York Freight Forwarding',
    title: 'Prime Freight Cargos – Fast, Safe, Global.',
    description: 'Headquartered in New York City, Prime Freight Cargos provides end-to-end logistics solutions tailored to your business needs. Real-time tracking and unmatched reliability.',
  },
  {
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000',
    tag: 'Safe & Secure Shipping',
    title: 'Reliable Freight Forwarding Solutions Worldwide.',
    description: 'From our New York hub to the rest of the world, we handle your cargo with the utmost care, ensuring it reaches its destination safely and on time.',
  }
];

const services = [
  {
    title: 'Air Freight',
    description: 'Fastest delivery for time-sensitive cargo with global coverage.',
    icon: Plane,
    color: 'bg-blue-500',
  },
  {
    title: 'Ocean Freight',
    description: 'Cost-effective solutions for large volume international shipping.',
    icon: Ship,
    color: 'bg-cyan-500',
  },
  {
    title: 'Road Transport',
    description: 'Reliable door-to-door delivery across UK and Europe.',
    icon: Truck,
    color: 'bg-indigo-500',
  },
];

const stats = [
  { label: 'Countries Covered', value: '150+' },
  { label: 'Shipments Delivered', value: '2M+' },
  { label: 'Satisfied Clients', value: '50k+' },
  { label: 'Expert Staff', value: '500+' },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].tag}
              className="w-full h-full object-cover brightness-[0.4]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 text-sm font-medium mb-6 backdrop-blur-sm">
                {slides[currentSlide].tag}
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                {slides[currentSlide].title.split(' – ').map((part, i) => (
                  <span key={i}>
                    {i > 0 && ' – '}
                    {i === 1 ? <span className="text-blue-500">{part}</span> : part}
                  </span>
                ))}
              </h1>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                {slides[currentSlide].description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/track"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group"
                >
                  Track Your Shipment
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/quote"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg font-semibold backdrop-blur-md transition-all text-center"
                >
                  Get a Free Quote
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 right-10 z-20 flex gap-4">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md transition-all"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md transition-all"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-10 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={cn(
                "h-1.5 transition-all rounded-full",
                currentSlide === i ? "w-8 bg-blue-600" : "w-4 bg-white/30"
              )}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Core Services</h2>
            <p className="text-slate-600 dark:text-slate-400">
              We offer a comprehensive range of transportation and logistics services designed to optimize your supply chain and reduce costs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group"
              >
                <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white transition-transform group-hover:scale-110", service.color)}>
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Choose PrimeFreight?</h2>
              <div className="space-y-8">
                {[
                  { icon: Shield, title: 'Secure & Insured', desc: 'Your cargo is fully protected with comprehensive insurance coverage.' },
                  { icon: Clock, title: 'On-Time Delivery', desc: 'We pride ourselves on our 99.8% on-time delivery record across the globe.' },
                  { icon: Globe, title: 'Global Network', desc: 'Strategic partnerships in over 150 countries ensure seamless logistics.' },
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                      <item.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1000"
                alt="Logistics warehouse"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-blue-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
                <div className="text-4xl font-bold mb-1">10+</div>
                <div className="text-sm font-medium opacity-80">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <div className="flex justify-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'E-commerce Director', text: 'PrimeFreight transformed our international shipping process. Their tracking system is second to none.' },
              { name: 'Mark Thompson', role: 'Supply Chain Manager', text: 'Reliable, professional, and always on time. They handle our complex road freight with ease.' },
              { name: 'David Chen', role: 'Operations Lead', text: 'The best logistics partner we have ever worked with. Their customer support is exceptional.' },
            ].map((testimonial, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 italic">
                <p className="text-slate-600 dark:text-slate-400 mb-6">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to move your cargo?</h2>
              <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
                Get in touch with our experts today for a customized logistics solution that fits your budget and timeline.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/quote" className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                  Request a Quote
                </Link>
                <Link to="/contact" className="px-10 py-4 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 transition-colors border border-blue-500">
                  Contact Us
                </Link>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-900/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
