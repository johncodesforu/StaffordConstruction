import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, you'd send the data here
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-white tracking-tight mb-6 uppercase">GET A FREE ESTIMATE</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to start your concrete project? Fill out the form below or give us a call to schedule your free on-site estimate.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-8 tracking-tight uppercase">CONTACT INFORMATION</h2>
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Phone</h4>
                    <a href="tel:9202329308" className="text-lg text-gray-600 hover:text-yellow-600 transition-colors">
                      920-232-9308
                    </a>
                    <p className="text-sm text-gray-400 mt-1">Call or text anytime</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Location</h4>
                    <p className="text-lg text-gray-600">4237 WI-21, Oshkosh, WI 54904</p>
                    <p className="text-sm text-gray-400 mt-1">Serving Oshkosh & surrounding areas</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">Hours</h4>
                    <p className="text-lg text-gray-600">Mon - Fri: 8:00 AM - 5:00 PM</p>
                    <p className="text-lg text-gray-600">Sat - Sun: Closed</p>
                  </div>
                </div>
              </div>

              {/* Info section */}
              <div className="mt-12 p-8 rounded-3xl bg-gray-100 border border-gray-200">
                <p className="text-gray-600 font-medium">
                  We are a locally owned and operated business serving the Oshkosh area. Contact us today for a free estimate on your next concrete project.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-10 md:p-16 rounded-[3rem] border border-gray-100">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-4 uppercase">THANK YOU!</h3>
                  <p className="text-lg text-gray-600 mb-8">
                    Your request has been received. We'll be in touch shortly to discuss your project.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-yellow-600 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-gray-900 mb-8 tracking-tight uppercase">SEND A MESSAGE</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Name</label>
                        <input
                          required
                          type="text"
                          className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                          placeholder="Your Name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Phone</label>
                        <input
                          required
                          type="tel"
                          className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                          placeholder="Your Phone Number"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Project Type</label>
                      <select className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all appearance-none">
                        <option>Driveway</option>
                        <option>Patio</option>
                        <option>Sidewalk</option>
                        <option>Garage Slab</option>
                        <option>Concrete Repair</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Message</label>
                      <textarea
                        required
                        rows={4}
                        className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                        placeholder="Tell us about your project..."
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-yellow-600 transition-all shadow-xl"
                    >
                      Send Request <Send size={20} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
