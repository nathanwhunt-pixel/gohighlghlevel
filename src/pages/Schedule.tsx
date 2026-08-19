import { useMemo, useState, type FormEvent } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Shield,
  Sparkles,
  Truck,
  User,
} from 'lucide-react';

const serviceOptions = [
  {
    id: 'paint-correction',
    icon: Sparkles,
    tag: 'Popular',
    title: 'Multi-Stage Paint Correction',
    price: 'From $299',
    duration: 'approx 4-6 hrs',
  },
  {
    id: 'ceramic-coating',
    icon: Shield,
    tag: 'Best Protection',
    title: 'Pro Ceramic Coating Package',
    price: 'From $599',
    duration: 'approx 6-8 hrs',
  },
  {
    id: 'organic-steam',
    icon: Sparkles,
    tag: 'Eco Safe',
    title: 'Mobile Organic Interior & Steam',
    price: 'From $179',
    duration: 'approx 2.5-3.5 hrs',
  },
  {
    id: 'ultimate',
    icon: Truck,
    tag: 'Showroom VIP',
    title: 'The Ultimate Hunt Auto Spa Package (All-In)',
    price: 'From $799',
    duration: 'Full Day',
  },
];

const timeWindows = [
  '09:00 AM (Morning Window)',
  '11:30 AM (Midday Window)',
  '02:00 PM (Afternoon Window)',
  '04:00 PM (Late Afternoon Window)',
];

const weekdayShort = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const monthShort = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function getUpcomingDays(count: number) {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      days.push(new Date(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

const Schedule = () => {
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(serviceOptions[0].id);
  const days = useMemo(() => getUpcomingDays(6), []);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState(1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />

      <section className="bg-slate-950 text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <Calendar className="w-4 h-4" /> Monday – Saturday: 9:00 AM – 6:00 PM
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Schedule Your Mobile Spa Appointment
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg">
            Select your service, choose an available day and time window, and Nate will arrive
            fully equipped at your St. Petersburg area location.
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
            <form onSubmit={handleSubmit} className="space-y-10">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h2 className="text-xl font-black text-slate-900">Select Desired Service</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {serviceOptions.map((service) => (
                    <button
                      type="button"
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`text-left bg-white border-2 rounded-2xl p-5 transition-colors ${
                        selectedService === service.id
                          ? 'border-blue-600 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex p-2.5 rounded-xl bg-blue-50 text-blue-600">
                          <service.icon className="w-5 h-5" />
                        </span>
                        <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                          {service.tag}
                        </span>
                      </div>
                      <p className="mt-4 font-bold text-slate-900">{service.title}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {service.price} &middot; {service.duration}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h2 className="text-xl font-black text-slate-900">
                    Choose Available Day &amp; Time Window
                  </h2>
                </div>
                <p className="ml-11 text-sm text-slate-500 mb-5">
                  Operating Hours: Monday – Saturday (9:00 AM – 6:00 PM)
                </p>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-4">
                  {days.map((day, i) => (
                    <button
                      type="button"
                      key={day.toISOString()}
                      onClick={() => setSelectedDay(i)}
                      className={`rounded-xl py-3 text-center border-2 transition-colors ${
                        selectedDay === i
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-[11px] font-bold uppercase tracking-wider opacity-80">
                        {weekdayShort[day.getDay()]}
                      </span>
                      <span className="block text-sm font-bold mt-0.5">
                        {monthShort[day.getMonth()]} {day.getDate()}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {timeWindows.map((slot, i) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setSelectedTime(i)}
                      className={`flex items-center gap-2 rounded-xl py-3.5 px-4 text-sm font-semibold border-2 transition-colors ${
                        selectedTime === i
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0" /> {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h2 className="text-xl font-black text-slate-900">
                    Your Vehicle &amp; St. Pete Location
                  </h2>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2">
                        Phone Number (Cell for SMS Confirmation) *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="tel"
                          className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="(952) 465-8214"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2">
                        Mobile Service Address (Driveway / Garage) *
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="123 4th St N, St. Petersburg, FL"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">
                      Vehicle Year, Make, Model &amp; Color / Specific Concerns
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <textarea
                        rows={3}
                        className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g. 2021 Porsche 911 Black, focus on hood swirl marks & dog hair removal"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 font-black text-base py-7 rounded-xl gap-2"
                >
                  <Calendar className="w-5 h-5" /> Request Appointment with Nate
                </Button>
                <p className="mt-3 text-center text-xs text-slate-500">
                  &#9733; Zero cancellation fees. Pay only when you are 100% satisfied with the
                  finish.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Schedule;
