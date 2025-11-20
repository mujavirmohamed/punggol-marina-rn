import Link from "next/link";
import { Calendar, Users, ArrowRight, Bell, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90 z-10"></div>
        {/* Placeholder for Hero Image - In production this would be a real image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532210317995-cc56d90177d9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50"></div>

        <div className="container relative z-20 text-center px-4">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold mb-6 border border-blue-500/30 backdrop-blur-sm">
            Welcome to Punggol Marina
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Building a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Vibrant</span> Community
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join us in creating a safe, inclusive, and engaging neighborhood for all residents. Discover events, book facilities, and stay connected.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events" className="btn btn-primary text-lg px-8 py-4">
              Explore Events <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/about" className="btn btn-outline border-white text-white hover:bg-white hover:text-slate-900 text-lg px-8 py-4">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats / Features */}
      <section className="container -mt-24 relative z-30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-white dark:bg-slate-800 border-none shadow-xl p-8 flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Community Events</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              Participate in exciting workshops, festivals, and gatherings organized for you.
            </p>
            <Link href="/events" className="text-blue-600 font-semibold hover:underline mt-auto">View Calendar &rarr;</Link>
          </div>

          <div className="card bg-white dark:bg-slate-800 border-none shadow-xl p-8 flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Facility Booking</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              Book BBQ pits, function rooms, and sports facilities with ease.
            </p>
            <Link href="/facilities" className="text-emerald-600 font-semibold hover:underline mt-auto">Book Now &rarr;</Link>
          </div>

          <div className="card bg-white dark:bg-slate-800 border-none shadow-xl p-8 flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Get Involved</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              Volunteer, join interest groups, and make a difference in your estate.
            </p>
            <Link href="/about" className="text-purple-600 font-semibold hover:underline mt-auto">Join Us &rarr;</Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="container py-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Updates</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Latest News</h2>
          </div>
          <Link href="/news" className="hidden md:flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium">
            View all news <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <article key={item} className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-4 aspect-video bg-slate-200 relative">
                {/* Placeholder for News Image */}
                <div className="absolute inset-0 bg-slate-300 group-hover:scale-105 transition-transform duration-500"></div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-bold">Announcement</span>
                <span className="text-slate-500 text-sm">Nov 20, 2025</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                Upcoming Maintenance of Playground at Block 123
              </h3>
              <p className="text-slate-500 line-clamp-2">
                Please be informed that the playground at Block 123 will be closed for maintenance works from...
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/news" className="btn btn-outline w-full">View all news</Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <Bell className="w-12 h-12 mx-auto mb-6 text-blue-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Connected with Alerts</h2>
            <p className="text-blue-100 text-lg mb-8">
              Subscribe to our newsletter or enable notifications to get real-time updates on estate matters, events, and emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-4 rounded-xl text-slate-900 w-full focus:outline-none focus:ring-4 focus:ring-blue-400/50"
              />
              <button className="btn bg-slate-900 text-white hover:bg-slate-800 shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
