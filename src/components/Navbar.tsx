"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, User, LogIn, LogOut, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 dark:bg-slate-900/80 dark:border-slate-800">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-blue-700 transition-colors">
                            P
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                            Punggol Marina <span className="text-blue-600">RN</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                            Home
                        </Link>
                        <Link href="/events" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                            Events
                        </Link>
                        <Link href="/facilities" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                            Facilities
                        </Link>
                        <Link href="/news" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                            News
                        </Link>
                        <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                            About Us
                        </Link>
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
                                >
                                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-slate-200" />
                                    <span>{user.name}</span>
                                    <ChevronDown className="w-4 h-4" />
                                </button>

                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 animate-in fade-in zoom-in-95 duration-200">
                                        <div className="px-4 py-2 border-b border-slate-100">
                                            <p className="text-xs text-slate-500">Signed in as</p>
                                            <p className="text-sm font-bold truncate">{user.email}</p>
                                        </div>
                                        <Link href="/dashboard" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                                            Dashboard
                                        </Link>
                                        <Link href="/profile" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                                            My Profile
                                        </Link>
                                        <button
                                            onClick={logout}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                        >
                                            <LogOut className="w-4 h-4" /> Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-2">
                                    <LogIn className="w-4 h-4" />
                                    Login
                                </Link>
                                <Link href="/login" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm hover:shadow-md flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    Singpass
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-slate-600 hover:text-slate-900"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                        <Link
                            href="/"
                            className="text-base font-medium text-slate-600 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/events"
                            className="text-base font-medium text-slate-600 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                        >
                            Events
                        </Link>
                        <Link
                            href="/facilities"
                            className="text-base font-medium text-slate-600 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                        >
                            Facilities
                        </Link>

                        {user ? (
                            <>
                                <div className="border-t border-slate-100 pt-4 mt-2">
                                    <div className="flex items-center gap-3 mb-4">
                                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full bg-slate-200" />
                                        <div>
                                            <p className="font-bold text-slate-900">{user.name}</p>
                                            <p className="text-xs text-slate-500">{user.email}</p>
                                        </div>
                                    </div>
                                    <Link href="/dashboard" className="block py-2 text-base font-medium text-slate-600">Dashboard</Link>
                                    <button onClick={logout} className="w-full text-left py-2 text-base font-medium text-red-600">Sign out</button>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col gap-3 mt-4">
                                <Link href="/login" className="w-full text-center py-3 text-base font-medium text-slate-600 border border-slate-200 rounded-lg">
                                    Login with OnePA
                                </Link>
                                <Link href="/login" className="w-full bg-red-600 text-white py-3 rounded-lg text-base font-medium flex items-center justify-center gap-2">
                                    <User className="w-4 h-4" />
                                    Login with Singpass
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
