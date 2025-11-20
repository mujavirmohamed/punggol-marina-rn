import Link from "next/link";
import { FACILITIES } from "@/lib/mockData";
import { Users, MapPin, DollarSign, Search, Filter, Check } from "lucide-react";

export default function FacilitiesPage() {
    return (
        <div className="container py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Facility Booking</h1>
                    <p className="text-slate-500 text-lg max-w-2xl">
                        Reserve our community spaces for your private events and gatherings.
                        From BBQ pits to function rooms, we have spaces for every occasion.
                    </p>
                </div>

                {/* Search & Filter */}
                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-grow md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search facilities..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                    <button className="btn btn-outline px-3">
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Facilities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {FACILITIES.map((facility) => (
                    <Link href={`/facilities/${facility.id}`} key={facility.id} className="group">
                        <div className="card p-0 overflow-hidden h-full flex flex-col md:flex-row hover:shadow-xl transition-all duration-300">
                            {/* Image */}
                            <div className="relative h-48 md:h-auto md:w-2/5 overflow-hidden">
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-slate-900 shadow-sm">
                                        {facility.type}
                                    </span>
                                </div>
                                <div
                                    className="w-full h-full bg-slate-200 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                                    style={{ backgroundImage: `url(${facility.image})` }}
                                ></div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow md:w-3/5">
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                                        {facility.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                                        <MapPin className="w-4 h-4 shrink-0" />
                                        <span>{facility.location}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <Users className="w-4 h-4 text-blue-500" />
                                        <span>Max {facility.capacity} Pax</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <DollarSign className="w-4 h-4 text-emerald-500" />
                                        <span>{facility.pricePerHour}/hr</span>
                                    </div>
                                </div>

                                <div className="mt-auto pt-4 border-t border-slate-100">
                                    <p className="text-xs text-slate-400 mb-3 line-clamp-2">{facility.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {facility.amenities.slice(0, 3).map((amenity, index) => (
                                            <span key={index} className="text-[10px] px-2 py-1 bg-slate-100 rounded-md text-slate-600 flex items-center gap-1">
                                                <Check className="w-3 h-3" /> {amenity}
                                            </span>
                                        ))}
                                        {facility.amenities.length > 3 && (
                                            <span className="text-[10px] px-2 py-1 bg-slate-100 rounded-md text-slate-600">
                                                +{facility.amenities.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
