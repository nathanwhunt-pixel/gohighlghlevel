import { useState, type FormEvent } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Calendar, Phone, CheckCircle2, Clock, MapPin } from 'lucide-react';

const services = [
  'Multi-Stage Paint Correction',
  'Ceramic Coating',
  'Organic Interior Steam Detail',
  'Hand Wash & Wax',
  'Full Package (Correction + Ceramic + Interior)',
];

const Schedule = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="bg-slate-950 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <Calendar className="w-4 h-4" /> Mon – Sat: 9am – 6pm
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Schedule Your Mobile Detail
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Tell us about your vehicle and we'll confirm your appointment window. Prefer to talk it
            through? Call or text (952) 465-8214.
          </p>
        </div>
      </section>

      <section className="flex-1 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-white border border-emerald-200 rounded-2xl p-10 text-center shadow-sm">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h2 className="text-2xl font-black text-slate-900">Request Received!</h2>
              <p className="mt-2 text-slate-600">
                Thanks for reaching out — Nate will text or call you shortly to confirm your
                appointment window.
              </p>
              <a href="tel:9524658214">
                <Button className="mt-6 bg-blue-600 hover:bg-blue-500 font-bold gap-2">
                  <Phone className="w-4 h-4" /> Call (952) 465-8214
                </Button>
              </a>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Email</label>
                <input
                  required
                  type="email"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Service Requested</label>
                <select
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Preferred Date</label>
                  <input
                    required
                    type="date"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Service Address</label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="St. Petersburg, FL"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Vehicle & Notes</label>
                <textarea
                  rows={4}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Year, make, model, and any details about condition or requests"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 font-black text-base py-6 rounded-xl gap-2"
              >
                <Calendar className="w-5 h-5" /> Request Appointment
              </Button>
            </form>
          )}

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Clock className="w-4 h-4 text-sky-500" /> Mon – Sat, 9am – 6pm
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-4 h-4 text-sky-500" /> St. Petersburg & Tampa Bay
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-4 h-4 text-sky-500" /> (952) 465-8214
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Schedule;
