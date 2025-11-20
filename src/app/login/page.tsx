"use client";

import { useAuth } from "@/context/AuthContext";
import { LogIn, User, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const { login, isLoading } = useAuth();

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <div className="mx-auto h-16 w-16 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-3xl mb-6 shadow-lg shadow-blue-500/30">
                        P
                    </div>
                    <h2 className="mt-6 text-3xl font-extrabold text-slate-900 dark:text-white">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Sign in to access your resident services
                    </p>
                </div>

                <div className="mt-8 space-y-6 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
                    <div className="space-y-4">
                        <button
                            onClick={() => login("singpass")}
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-3 px-4 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-[#D92D20] hover:bg-[#b9251b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed group"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <ShieldCheck className="w-6 h-6" />
                                    <span>Log in with Singpass</span>
                                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                                </>
                            )}
                        </button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white dark:bg-slate-800 text-slate-500">Or continue with</span>
                            </div>
                        </div>

                        <button
                            onClick={() => login("onepa")}
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-3 px-4 py-4 border border-slate-300 dark:border-slate-600 text-base font-medium rounded-xl text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            <LogIn className="w-5 h-5" />
                            <span>Log in with OnePA</span>
                        </button>
                    </div>

                    <p className="text-center text-xs text-slate-500 mt-4">
                        By logging in, you agree to our <Link href="/terms" className="text-blue-600 hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
                    </p>
                </div>
            </div>
        </div>
    );
}
