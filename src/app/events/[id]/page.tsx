import Link from "next/link";
import { EVENTS } from "@/lib/mockData";
import { Calendar, MapPin, Clock, ArrowLeft, Share2, Users, CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";

export default function EventDetailsPage({ params }: { params: { id: string } }) {
    const event = EVENTS.find((e) => e.id === params.id);

    if (!event) {
        notFound();
    }

    return (
        <div className="pb-20">
            {/* Hero / Header */}
            <div className="relative h-[400px] bg-slate-900">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: `url(${event.image})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>

                <div className="container relative h-full flex flex-col justify-end pb-12 text-white">
                    <Link href="/events" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors w-fit">
                        <ArrowLeft className="w-4 h-4" /> Back to Events
                    </Link>
                    <div className="flex gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-blue-600 text-xs font-bold">
                            {event.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold">
                            {event.price}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{event.title}</h1>
                    <div className="flex flex-wrap gap-6 text-slate-300">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-blue-400" />
                            <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-400" />
                            <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-blue-400" />
                            <span>{event.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">About this Event</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">
                            {event.description}
                        </p>
                        <p className="text-slate-600 leading-relaxed mt-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Location</h2>
                        <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                            {/* Placeholder for Map */}
                            <div className="text-center">
                                <MapPin className="w-12 h-12 mx-auto mb-2" />
                                <p>Map Integration Placeholder</p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar / Booking Card */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 card p-6 border-t-4 border-t-blue-600">
                        <h3 className="text-xl font-bold mb-6">Registration</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                                <span className="text-slate-500">Price</span>
                                <span className="font-bold text-xl">{event.price}</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                                <span className="text-slate-500">Spots Remaining</span>
                                <span className="font-bold text-emerald-600">{event.capacity - event.registered} / {event.capacity}</span>
                            </div>
                        </div>

                        <button className="btn btn-primary w-full py-4 text-lg mb-4">
                            Book Now
                        </button>

                        <p className="text-xs text-center text-slate-400 mb-6">
                            You will be redirected to OnePA or Singpass for verification.
                        </p>

                        <div className="bg-slate-50 p-4 rounded-lg">
                            <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                                <Share2 className="w-4 h-4" /> Share this event
                            </h4>
                            <div className="flex gap-2">
                                <button className="flex-1 py-2 text-xs font-medium bg-white border border-slate-200 rounded hover:bg-slate-50">Facebook</button>
                                <button className="flex-1 py-2 text-xs font-medium bg-white border border-slate-200 rounded hover:bg-slate-50">Twitter</button>
                                <button className="flex-1 py-2 text-xs font-medium bg-white border border-slate-200 rounded hover:bg-slate-50">Copy Link</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
