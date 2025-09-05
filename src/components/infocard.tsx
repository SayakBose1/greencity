"use client";

import Image from "next/image";
import {
    X,
    MapPin,
    Phone,
    ExternalLink,
    Tag,
    Star,
    Award,
    Shield,
} from "lucide-react";
import { useState } from "react";

interface InfoCardProps {
    name: string;
    description: string;
    images: string[];
    contact: string;
    address: string;
    link: string;
    category: string;
    id: number;
    onClose: () => void;
}

export default function InfoCard({
    name,
    description,
    images,
    contact,
    address,
    link,
    category,
    onClose,
}: InfoCardProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    return (
        <div className="absolute bottom-4 left-4 z-50 w-96 max-w-[calc(100vw-2rem)] md:max-w-md">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-left-4 duration-500 border border-white/20 ring-1 ring-black/5">
                {/* Premium Header Design */}
                <div className="relative p-6 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border-b border-green-100/50">
                    {/* Sophisticated Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.03]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1)_0%,transparent_50%)]"></div>
                        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(16,185,129,0.05)_60deg,transparent_120deg)]"></div>
                    </div>

                    {/* Premium Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 bg-white/80 hover:bg-white border border-slate-200/60 hover:border-red-200 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm group z-20"
                    >
                        <X className="w-4 h-4 text-slate-500 group-hover:text-red-500 transition-colors duration-200" />
                    </button>

                    {/* Enhanced Header Content */}
                    <div className="flex items-start space-x-4 pr-12">
                        <div className="relative group">
                            {/* Main Icon Container */}
                            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                                <span className="text-white font-bold text-xl relative z-10">
                                    🌱
                                </span>
                            </div>

                            {/* Status Indicator */}
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-3 border-white shadow-lg flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            </div>

                            {/* Verification Badge */}
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
                                <Shield className="w-2.5 h-2.5 text-white" />
                            </div>
                        </div>

                        <div className="min-w-0 flex-1 space-y-2">
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 leading-tight">
                                    {name}
                                </h2>
                                <div className="flex items-center mt-2 space-x-2">
                                    <div className="flex items-center bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-full px-3 py-1">
                                        <Tag className="w-3 h-3 text-green-600 mr-1.5" />
                                        <span className="text-xs text-green-700 font-bold uppercase tracking-wider">
                                            {category}
                                        </span>
                                    </div>
                                    <div className="flex items-center bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-full px-2 py-1">
                                        <Star className="w-3 h-3 text-amber-500 mr-1" />
                                        <span className="text-xs text-amber-700 font-semibold">
                                            4.8
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Premium Content Area */}
                <div className="max-h-[32rem] overflow-y-scroll scrollbar-thin scrollbar-thumb-scroll-thumb scrollbar-track-scroll-track">
                    {/* Premium Image Gallery */}
                    <div className="relative group">
                        <div className="relative h-52 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 overflow-hidden">
                            <Image
                                src={images[currentImageIndex]}
                                alt={`${name} - Image ${currentImageIndex + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                sizes="400px"
                            />

                            {/* Sophisticated Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5"></div>

                            {/* Premium Navigation */}
                            {images.length > 1 && (
                                <>
                                    <button
                                        onClick={() =>
                                            setCurrentImageIndex((prev) =>
                                                prev === 0
                                                    ? images.length - 1
                                                    : prev - 1
                                            )
                                        }
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                                    >
                                        <span className="text-slate-700 text-xl font-bold">
                                            ‹
                                        </span>
                                    </button>
                                    <button
                                        onClick={() =>
                                            setCurrentImageIndex((prev) =>
                                                prev === images.length - 1
                                                    ? 0
                                                    : prev + 1
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                                    >
                                        <span className="text-slate-700 text-xl font-bold">
                                            ›
                                        </span>
                                    </button>
                                </>
                            )}

                            {/* Enhanced Image Counter */}
                            {images.length > 1 && (
                                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                                    <span className="text-white/90">
                                        {currentImageIndex + 1}
                                    </span>
                                    <span className="text-white/60 mx-1">
                                        /
                                    </span>
                                    <span className="text-white/90">
                                        {images.length}
                                    </span>
                                </div>
                            )}

                            {/* Quality Badge */}
                            <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm border border-white/20">
                                <Award className="w-3 h-3 inline mr-1" />
                                Verified
                            </div>
                        </div>

                        {/* Premium Image Indicators */}
                        {images.length > 1 && (
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                                {images.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() =>
                                            setCurrentImageIndex(index)
                                        }
                                        className={`transition-all duration-300 rounded-full ${
                                            index === currentImageIndex
                                                ? "w-6 h-2 bg-white shadow-lg"
                                                : "w-2 h-2 bg-white/60 hover:bg-white/80 hover:scale-125"
                                        }`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Premium Content Section */}
                    <div className="p-6 space-y-2 bg-gradient-to-b from-white to-slate-50/50">
                        {/* Premium Description */}
                        <div className="space-y-3">
                            <div className="flex items-center">
                                <div className="w-1 h-5 bg-gradient-to-b from-emerald-500 to-green-600 rounded-full mr-3"></div>
                                <h3 className="text-lg font-bold text-slate-900">
                                    About this location
                                </h3>
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed pl-4">
                                {description}
                            </p>
                        </div>

                        {/* Premium Contact Cards */}
                        <div className="space-y-1">
                            {/* Location Card */}
                            <div className="group p-4 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl border border-slate-200/60 hover:border-emerald-200 hover:shadow-lg transition-all duration-300 backdrop-blur-sm">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                                        <MapPin className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1">
                                            Location
                                        </p>
                                        <p className="text-sm text-slate-700 leading-snug font-medium">
                                            {address}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Card */}
                            <div className="group p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200/60 hover:border-blue-300 hover:shadow-lg transition-all duration-300 backdrop-blur-sm">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                                        <Phone className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1">
                                            Contact
                                        </p>
                                        <a
                                            href={`tel:${contact}`}
                                            className="text-sm text-blue-600 hover:text-blue-700 transition-colors font-semibold"
                                        >
                                            {contact}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Premium Action Button */}
                        <div className="pt-2">
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center justify-center w-full bg-gradient-to-r from-emerald-600 via-green-500 to-teal-600 hover:from-emerald-700 hover:via-green-600 hover:to-teal-700 text-white font-bold px-6 py-4 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] overflow-hidden"
                            >
                                {/* Button Background Effects */}
                                <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>

                                {/* Button Content */}
                                <ExternalLink className="w-5 h-5 mr-3 relative z-10 group-hover:rotate-12 transition-transform duration-200" />
                                <span className="relative z-10 text-lg">
                                    Explore Location
                                </span>

                                {/* Shimmer Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
