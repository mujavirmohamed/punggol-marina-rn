import Link from "next/link";
import { EVENTS } from "@/lib/mockData";
import { Calendar, MapPin, Clock, Search, Filter } from "lucide-react";

export default function EventsPage() {
    return (
        <div className="container py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Upcoming Events</h1>
                    <p className="text-slate-500 text-lg max-w-2xl">
                        Discover and join activities happening in our neighborhood. From fitness classes to festive celebrations, there's something for everyone.
                    </p>
                </div>

                {/* Search & Filter (Visual only for now) */}
                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-grow md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search events..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                    <button className="btn btn-outline px-3">
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {EVENTS.map((event) => (
                    <Link href={`/events/${event.id}`} key={event.id} className="group">
                        <div className="card p-0 overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300">
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-slate-900 shadow-sm">
                                        {event.category}
                                    </span>
                                </div>
                                {/* Image Placeholder */}
                                <div
                                    className="w-full h-full bg-slate-200 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                                    style={{ backgroundImage: `url(${event.image})` }}
                                ></div>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-blue-600 font-bold text-sm mb-1">{event.date}</p>
                                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                                            {event.title}
                                        </h3>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6 text-slate-500 text-sm">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 shrink-0" />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 shrink-0" />
                                        <span className="line-clamp-1">{event.location}</span>
                                    </div>
                                </div>

                                <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-100">
                                    <span className="font-bold text-lg text-slate-900">{event.price}</span>
                                    <span className="text-sm font-medium text-blue-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                        Details &rarr;
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
