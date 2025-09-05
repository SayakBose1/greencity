"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import InfoCard from "@/components/infocard";

// Dynamic imports for SSR-safe Leaflet
const MapContainer = dynamic(
    () => import("react-leaflet").then((m) => m.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import("react-leaflet").then((m) => m.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import("react-leaflet").then((m) => m.Marker),
    { ssr: false }
);

type Hotspot = {
    id: number;
    name: string;
    lat: number;
    lng: number;
    description: string;
    images: string[];
    contact: string;
    address: string;
    link: string;
    category: string;
};

const HOTSPOTS: Hotspot[] = [
    {
        id: 1,
        name: "Eco Park",
        lat: 22.6036,
        lng: 88.4711,
        description: "Urban park focused on sustainability and green innovation with walking trails, renewable energy exhibits, and biodiversity conservation.",
        images: ["/eco1.png", "/eco2.png", "/eco3.png"],
        contact: "+91 33 2357 5432",
        address: "New Town, Rajarhat, Kolkata - 700156",
        link: "https://www.wbfdc.com/eco-park",
        category: "Urban Park"
    },
    {
        id: 2,
        name: "New Town Solar Housing",
        lat: 22.5815,
        lng: 88.4654,
        description: "Solar-powered residential blocks with smart infrastructure, rainwater harvesting, and energy-efficient architecture.",
        images: ["/solar1.png", "/solar2.png", "/solar3.png"],
        contact: "+91 33 2357 8901",
        address: "Action Area II, New Town, Kolkata - 700160",
        link: "https://www.hidco.in/",
        category: "Green Housing"
    },
    {
        id: 3,
        name: "Kolkata Biodiversity Garden",
        lat: 22.5645,
        lng: 88.4037,
        description: "A lush space preserving the city's ecological richness with native plant species and wildlife conservation programs.",
        images: ["/bio1.png", "/bio2.png"],
        contact: "+91 33 2286 4521",
        address: "Alipore, Kolkata - 700027",
        link: "https://www.kmcgov.in",
        category: "Conservation"
    },
    {
        id: 4,
        name: "Victoria Memorial Green Initiative",
        lat: 22.5448,
        lng: 88.3426,
        description: "Historic monument with sustainable tourism practices, solar lighting, and heritage conservation with eco-friendly approaches.",
        images: ["/vic1.png", "/vic2.png"],
        contact: "+91 33 2223 1890",
        address: "1, Queens Way, Kolkata - 700071",
        link: "https://www.victoriamemorial-cal.org",
        category: "Heritage Green"
    },
    {
        id: 5,
        name: "Millennium Park Wetland",
        lat: 22.5563,
        lng: 88.3319,
        description: "Urban wetland restoration project with water treatment facilities and migratory bird habitat conservation.",
        images: ["/mil1.png", "/mil2.png", "/mil3.png"],
        contact: "+91 33 2248 7654",
        address: "Strand Road, Kolkata - 700001",
        link: "https://www.kmcgov.in/millennium-park",
        category: "Wetland Conservation"
    },
    {
        id: 6,
        name: "Netaji Indoor Stadium Green Roof",
        lat: 22.5626,
        lng: 88.3639,
        description: "Sports complex with innovative green roof technology, rainwater harvesting, and renewable energy systems.",
        images: ["/nit1.png", "/nit2.png"],
        contact: "+91 33 2454 3210",
        address: "1/1A, Strand Road, Kolkata - 700013",
        link: "https://www.netajistadium.org",
        category: "Green Infrastructure"
    },
    {
        id: 7,
        name: "Botanical Garden Research Center",
        lat: 22.5697,
        lng: 88.2639,
        description: "Premier botanical research facility with rare plant species, climate change studies, and sustainable agriculture programs.",
        images: ["/bot1.png", "/bot2.png", "/bot3.png"],
        contact: "+91 33 2668 0667",
        address: "Botanical Garden Road, Shibpur, Howrah - 711103",
        link: "https://www.bsi.gov.in",
        category: "Research Center"
    },
    {
        id: 8,
        name: "Salt Lake Waste-to-Energy Plant",
        lat: 22.5767,
        lng: 88.4142,
        description: "State-of-the-art facility converting municipal waste to clean energy, serving as a model for urban waste management.",
        images: ["/salt1.png", "/salt2.png"],
        contact: "+91 33 2334 5678",
        address: "Sector V, Salt Lake City, Kolkata - 700091",
        link: "https://www.kmc.gov.in/waste-management",
        category: "Waste Management"
    },
    {
        id: 9,
        name: "Rabindra Sarovar Green Belt",
        lat: 22.5052,
        lng: 88.3562,
        description: "Urban lake ecosystem with jogging tracks, meditation gardens, and community environmental education programs.",
        images: ["/rab1.png", "/rab2.png", "/rab3.png"], // Fixed: removed space
        contact: "+91 33 2473 9012",
        address: "Southern Avenue, Kolkata - 700029",
        link: "https://www.kmcgov.in/rabindra-sarovar",
        category: "Urban Lake"
    },
    {
        id: 10,
        name: "Howrah Bridge Solar Lighting",
        lat: 22.5851,
        lng: 88.3467,
        description: "Iconic bridge retrofitted with solar-powered LED lighting system and smart traffic management technology.",
        images: ["/how1.png", "/how2.png"],
        contact: "+91 33 2230 4567",
        address: "Howrah Bridge, Kolkata - 700001",
        link: "https://www.kmcgov.in/howrah-bridge",
        category: "Smart Infrastructure"
    }
];

export default function MapPage() {
    const [selected, setSelected] = useState<Hotspot | null>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        // Set client-side flag
        setIsClient(true);
        
        // Only run on client side and dynamically import Leaflet
        if (typeof window !== 'undefined') {
            import('leaflet').then((L) => {
                // Fix for default Leaflet markers
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                delete (L.Icon.Default.prototype as any)._getIconUrl;
                L.Icon.Default.mergeOptions({
                    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
                });
            });
        }
    }, []);

    // Show loading until client-side
    if (!isClient) {
        return (
            <div className="relative h-screen w-full bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-green-700 font-medium">Loading Green City Map...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative h-screen w-full bg-gradient-to-br from-green-50 to-emerald-50">
            {/* Map Container - Full Height */}
            <MapContainer
                center={[22.5726, 88.3639]}
                zoom={12}
                className="h-full w-full z-10"
                style={{ height: '100vh', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {HOTSPOTS.map((spot) => (
                    <Marker
                        key={spot.id}
                        position={[spot.lat, spot.lng]}
                        eventHandlers={{
                            click: () => setSelected(spot),
                        }}
                    />
                ))}
            </MapContainer>

            {/* Enhanced Info Card */}
            {selected && (
                <InfoCard
                    name={selected.name}
                    description={selected.description}
                    images={selected.images}
                    contact={selected.contact}
                    address={selected.address}
                    link={selected.link}
                    category={selected.category}
                    id={selected.id}
                    onClose={() => setSelected(null)}
                />
            )}
        </div>
    );
}
