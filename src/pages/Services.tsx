import { motion } from 'motion/react';
import { Plane, Ship, Truck, Box, Shield, Globe, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Air Freight',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=1000',
    description: 'Our air freight services offer the fastest transit times for your urgent shipments. We provide global door-to-door delivery with real-time tracking.',
    features: ['Express delivery', 'Global network', 'Customs handling', 'Temperature controlled'],
    pricing: 'From £4.50/kg'
  },
  {
    title: 'Ocean Freight',
    icon: Ship,
    image: 'https://images.unsplash.com/photo-1494412574743-0194852482ab?auto=format&fit=crop&q=80&w=1000',
    description: 'Cost-effective and reliable sea freight solutions for large volume shipments. We handle FCL (Full Container Load) and LCL (Less than Container Load).',
    features: ['FCL & LCL options', 'Port-to-port', 'Weekly departures', 'Project cargo'],
    pricing: 'From £0.80/kg'
  },
  {
    title: 'Road Transport',
    icon: Truck,
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1000',
    description: 'Comprehensive road transport network across the UK and Europe. Reliable scheduled departures and dedicated vehicle options.',
    features: ['UK-wide coverage', 'European network', 'GPS tracking', 'Tail-lift delivery'],
    pricing: 'From £1.20/kg'
  },
  {
    title: 'Warehousing',
    icon: Box,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
    description: 'Secure storage solutions with inventory management and order fulfillment services. Strategically located warehouses for efficient distribution.',
    features: ['Secure storage', 'Inventory management', 'Pick & pack', 'Cross-docking'],
    pricing: 'Custom Quote'
  }
];

export default function Services() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Logistics Services</h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg">
            Comprehensive transportation and supply chain solutions tailored to your business requirements.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, i) => (
              <div key={service.title} className={`flex flex-col lg:items-center gap-12 ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video"
                  >
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-6 left-6 bg-blue-600 p-4 rounded-2xl text-white shadow-lg">
                      <service.icon className="h-8 w-8" />
                    </div>
                  </motion.div>
                </div>
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-3xl font-bold mb-6">{service.title}</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {service.features.map(feature => (
                        <div key={feature} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="h-5 w-5 text-blue-500 shrink-0" />
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Starting Price</div>
                        <div className="text-2xl font-bold text-blue-600">{service.pricing}</div>
                      </div>
                      <Link to="/quote" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors">
                        Get Quote
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Partner With Us?</h2>
            <p className="text-slate-500">We go beyond simple transportation to provide strategic value.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Compliance', desc: 'Full customs clearance and regulatory compliance handling for all regions.' },
              { icon: Globe, title: 'Network', desc: 'Access to a global network of agents and carriers for seamless transit.' },
              { icon: Clock, title: 'Reliability', desc: 'Real-time visibility and proactive communication at every stage.' },
            ].map((item, i) => (
              <div key={i} className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
