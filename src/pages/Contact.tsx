import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Calendar } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="bg-slate-950 text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Get In Touch
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg">
            Questions about a service, pricing, or availability? Reach out directly — we usually
            respond within the hour.
          </p>
        </div>
      </section>

      <section className="flex-1 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href="tel:9524658214"
            className="bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
          >
            <div className="inline-flex p-4 rounded-xl bg-blue-600 text-white mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Call or Text</h3>
            <p className="mt-2 text-slate-600 text-sm">(952) 465-8214</p>
          </a>

          <a
            href="mailto:huntautospa@gmail.com"
            className="bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
          >
            <div className="inline-flex p-4 rounded-xl bg-slate-900 text-white mb-4">
              <Mail className="w-6 h-6 text-sky-400" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Email</h3>
            <p className="mt-2 text-slate-600 text-sm">huntautospa@gmail.com</p>
          </a>

          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <div className="inline-flex p-4 rounded-xl bg-emerald-600 text-white mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Service Area</h3>
            <p className="mt-2 text-slate-600 text-sm">St. Petersburg & Tampa Bay, FL</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-sky-400" />
              <div>
                <p className="font-bold">Business Hours</p>
                <p className="text-sm text-slate-300">Monday – Saturday, 9am – 6pm</p>
              </div>
            </div>
            <Link to="/schedule">
              <Button className="bg-blue-600 hover:bg-blue-500 font-bold gap-2 px-6 py-6 rounded-xl">
                <Calendar className="w-4 h-4" /> Schedule Online
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
