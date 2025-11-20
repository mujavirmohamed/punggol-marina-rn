import Link from "next/link";
import { FACILITIES } from "@/lib/mockData";
import { MapPin, Users, DollarSign, ArrowLeft, CheckCircle, Info, Calendar as CalendarIcon } from "lucide-react";
import { notFound } from "next/navigation";

export default function FacilityDetailsPage({ params }: { params: { id: string } }) {
    const facility = FACILITIES.find((f) => f.id === params.id);

    if (!facility) {
        notFound();
    }

    return (
        <div className="pb-20">
            {/* Hero */}
            <div className="relative h-[300px] bg-slate-900">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: `url(${facility.image})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>

                <div className="container relative h-full flex flex-col justify-end pb-12 text-white">
                    <Link href="/facilities" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors w-fit">
                        <ArrowLeft className="w-4 h-4" /> Back to Facilities
                    </Link>
                    <h1 className="text-4xl font-bold mb-2">{facility.name}</h1>
                    <div className="flex items-center gap-2 text-slate-300">
                        <MapPin className="w-5 h-5 text-blue-400" />
                        <span>{facility.location}</span>
                    </div>
                </div>
            </div>

            <div className="container mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Description</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">
                            {facility.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {facility.amenities.map((amenity, index) => (
                                <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-slate-50 border border-slate-100">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                        <CheckCircle className="w-4 h-4" />
                                    </div>
                                    <span className="font-medium text-slate-700">{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Rules & Regulations</h2>
                        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
                            <div className="flex gap-3 mb-4">
                                <Info className="w-6 h-6 text-amber-600 shrink-0" />
                                <h3 className="font-bold text-amber-900">Important Information</h3>
                            </div>
                            <ul className="list-disc list-inside space-y-2 text-amber-800/80 ml-2">
                                <li>Bookings must be made at least 3 days in advance.</li>
                                <li>Payment must be made within 24 hours of booking confirmation.</li>
                                <li>Please keep the noise level down after 10:00 PM.</li>
                                <li>Clean up the area after use to avoid penalty fees.</li>
                            </ul>
                        </div>
                    </section>
                </div>

                {/* Sidebar / Booking Card */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 card p-6 border-t-4 border-t-emerald-500">
                        <h3 className="text-xl font-bold mb-6">Book this Facility</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                                <span className="text-slate-500 flex items-center gap-2">
                                    <DollarSign className="w-4 h-4" /> Rate
                                </span>
                                <span className="font-bold text-xl">{facility.pricePerHour} <span className="text-sm font-normal text-slate-400">/ hour</span></span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                                <span className="text-slate-500 flex items-center gap-2">
                                    <Users className="w-4 h-4" /> Capacity
                                </span>
                                <span className="font-bold">{facility.capacity} Pax</span>
                            </div>
                        </div>

                        {/* Mock Calendar/Date Picker */}
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Select Date</label>
                            <div className="relative">
                                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="date"
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                />
                            </div>
                        </div>

                        <div className="mb-8">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Select Time Slot</label>
                            <div className="grid grid-cols-2 gap-2">
                                <button className="py-2 px-3 rounded border border-slate-200 text-sm hover:border-emerald-500 hover:text-emerald-600 transition-colors">09:00 - 11:00</button>
                                <button className="py-2 px-3 rounded border border-emerald-500 bg-emerald-50 text-emerald-700 text-sm font-bold">11:00 - 13:00</button>
                                <button className="py-2 px-3 rounded border border-slate-200 text-sm hover:border-emerald-500 hover:text-emerald-600 transition-colors">13:00 - 15:00</button>
                                <button className="py-2 px-3 rounded border border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50 text-sm">15:00 - 17:00</button>
                            </div>
                        </div>

                        <button className="btn bg-emerald-600 hover:bg-emerald-700 text-white w-full py-4 text-lg shadow-lg shadow-emerald-200">
                            Proceed to Booking
                        </button>

                        <p className="text-xs text-center text-slate-400 mt-4">
                            Login with Singpass required for booking.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
