import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Star, Quote, HardHat, Ruler, Clock, ThumbsUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative py-32 flex items-center overflow-hidden bg-gray-900">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-yellow-600 text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6">
            Oshkosh's Dedicated Concrete Specialists
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-8">
            EXPERT CONCRETE <br />
            <span className="text-yellow-500">CONTRACTORS.</span> <br />
            PERIOD.
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            We specialize exclusively in concrete. From precision walkways and patios to durable driveways, we focus on one thing and do it better than anyone else in Oshkosh.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="bg-yellow-600 hover:bg-yellow-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105"
            >
              Get a Free Estimate
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all"
            >
              Our Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServicesPreview = () => {
  const services = [
    {
      title: 'Driveways',
      description: 'Durable, smooth, and perfectly graded driveways built to last through Wisconsin winters.',
      icon: <HardHat className="text-yellow-600" size={32} />,
    },
    {
      title: 'Patios',
      description: 'Beautiful outdoor living spaces designed for relaxation and entertainment.',
      icon: <Ruler className="text-yellow-600" size={32} />,
    },
    {
      title: 'Sidewalks',
      description: 'Safe and clean walkways for residential and commercial properties.',
      icon: <Clock className="text-yellow-600" size={32} />,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4">OUR SERVICES</h2>
          <div className="w-20 h-1.5 bg-yellow-600 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 transition-all"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
              <Link to="/services" className="text-yellow-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn More <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: 'Locally Trusted', desc: 'Deep roots in the Oshkosh community.' },
    { title: 'Professional & Reliable', desc: 'We show up on time and do what we say.' },
    { title: 'High-Quality Workmanship', desc: 'Attention to detail in every pour.' },
    { title: 'Friendly & Easy to Work With', desc: 'Clear communication from start to finish.' },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-full">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-8 leading-tight">
              WHY CHOOSE <br />
              <span className="text-yellow-600">STAFFORD CONSTRUCTION?</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="shrink-0">
                    <CheckCircle2 className="text-yellow-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{reason.title}</h4>
                    <p className="text-sm text-gray-600">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: 'Jessica Sanchez',
      text: 'They did an awesome job on our driveway. Very nice and easy to work with.',
      rating: 5,
    },
    {
      name: 'Michael R.',
      text: 'Professional, efficient, and finished on time. The patio looks incredible.',
      rating: 5,
    },
    {
      name: 'Sarah L.',
      text: 'Excellent workmanship, even on small projects. Highly recommend Stafford!',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight mb-4">WHAT OUR CUSTOMERS SAY</h2>
          <div className="w-20 h-1.5 bg-yellow-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-gray-800 p-10 rounded-3xl border border-gray-700 relative">
              <Quote className="absolute top-6 right-6 text-gray-700" size={40} />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-lg text-gray-300 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center font-bold text-xl">
                  {review.name[0]}
                </div>
                <span className="font-bold">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-yellow-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">
          READY TO START YOUR PROJECT?
        </h2>
        <p className="text-xl text-yellow-100 mb-10">
          Call now or request a free estimate today. We’re ready to help you build something great.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="tel:9202329308"
            className="bg-white text-yellow-600 px-10 py-5 rounded-full font-black text-xl shadow-xl hover:bg-gray-100 transition-all"
          >
            920-232-9308
          </a>
          <Link
            to="/contact"
            className="bg-gray-900 text-white px-10 py-5 rounded-full font-black text-xl shadow-xl hover:bg-gray-800 transition-all"
          >
            Request Estimate
          </Link>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </div>
  );
}
