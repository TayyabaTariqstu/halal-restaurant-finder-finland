//This component renders the detailed view of a single restaurant. It retrieves the restaurant ID from the URL parameters, fetches the restaurant data from the list of restaurants, and displays information.
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, MapPin, Clock, Heart, Share2 } from "lucide-react";
import MapView from "../Map/MapView";
import { useRestaurants } from "../../hooks/useRestaurants";
import { getRestaurantImage } from "../../utils/getRestaurantImage";   

import Header from "../Layout/Header";

export default function RestaurantDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { restaurants, loading } = useRestaurants();
    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        if (restaurants.length > 0) {
            const found = restaurants.find(r =>
                String(r.id || r.name) === String(id)
            );
            setRestaurant(found);
        }
    }, [id, restaurants]);

    if (loading) return <div className="flex h-screen items-center justify-center text-2xl">Loading...</div>;
    if (!restaurant) return <div className="p-10 text-center text-red-500">Restaurant not found</div>;

    const singleMapData = [restaurant];
    const heroImage = getRestaurantImage(restaurant);   // ← Same function use ho raha hai

    return (
        <div className="flex flex-col h-screen bg-white overflow-hidden">

            <Header
                search=""
                setSearch={() => { }}
                handleNearMe={() => { }}
                nearMeLoading={false}
                hideSearch={true}
            />

            <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">

                {/* LEFT - MAP  */}
                <div className="lg:w-2/5 border-r relative hidden lg:block">   
                    <MapView
                        restaurants={singleMapData}
                        selectedRestaurant={restaurant}
                        onSelect={() => { }}
                    />
                </div>

                {/* RIGHT - DETAILS */}
                <div className="flex-1 overflow-y-auto bg-white relative">

                    {/* Back Button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="absolute top-6 left-6 z-30 bg-white p-3 rounded-full shadow-xl border border-gray-100 cursor-pointer hover:bg-gray-50"
                    >
                        <ArrowLeft size={24} className="text-gray-800" />
                    </button>

                    {/* Hero Image Section */}
                    <div className="relative h-100 lg:h-110 overflow-hidden">
                        <img
                            src={heroImage}
                            alt={restaurant.name}
                            className="w-full h-full object-cover"
                        />

                        {/* VERIFIED HALAL + Rating */}
                        <div className="absolute bottom-6 left-6 flex items-center gap-3 z-20">
                            <div className="bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md">
                                {restaurant.halal_status || "VERIFIED HALAL"}
                            </div>
                            <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md flex items-center gap-1.5">
                                <span className="font-semibold text-lg leading-none">4.8</span>
                                <span className="text-yellow-500 text-2xl leading-none">★</span>
                                <span className="text-gray-600 text-sm font-medium">(124 reviews)</span>
                            </div>
                        </div>
                    </div>

                    <div className="px-6 lg:px-10 pt-8 pb-12">

                        <h1 className="text-[42px] lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
                            {restaurant.name}
                        </h1>

                        <div className="flex items-start justify-between gap-6 mb-10">
                            <div>
                                <div className="flex items-center gap-2 text-gray-600 mb-1">
                                    <span className="font-medium">
                                        {restaurant.cuisine}
                                    </span>
                                </div>
                                <div className="text-gray-500 text-xl">
                                    {restaurant.distance || "1.2km away"}
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button className="w-12 h-12 bg-emerald-600 hover:bg-emerald-700 transition-colors rounded-2xl flex items-center justify-center shadow-md">
                                    <Heart size={26} className="text-white fill-white" />
                                </button>

                                <button className="w-12 h-12 bg-white border border-gray-300 hover:bg-gray-50 transition-colors rounded-2xl flex items-center justify-center shadow-md">
                                    <Share2 size={26} className="text-gray-700" />
                                </button>
                            </div>
                        </div>

                        {/* Location & Opening Hours */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-gray-100 p-7 rounded-3xl">
                                <div className="flex items-center gap-3 mb-5 text-emerald-700">
                                    <MapPin size={28} />
                                    <span className="font-semibold uppercase tracking-widest text-sm">LOCATION</span>
                                </div>
                                <p className="text-gray-700 leading-relaxed">
                                    {restaurant.address || "Urho Kekkosen katu 1"}<br />
                                    00100 Helsinki, Finland
                                </p>
                            </div>

                            <div className="bg-gray-100 p-7 rounded-3xl">
                                <div className="flex items-center gap-3 mb-5 text-emerald-700">
                                    <Clock size={28} />
                                    <span className="font-semibold uppercase tracking-widest text-sm">OPENING HOURS</span>
                                </div>
                                <div className="text-gray-700 space-y-1">
                                    <p>Mon – Thu <span className="float-right">11:00 – 21:00</span></p>
                                    <p>Friday <span className="float-right">11:00 – 23:00</span></p>
                                    <p>Sat – Sun <span className="float-right">12:00 – 22:00</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Map */}
                <div className="lg:hidden h-96 border-t">
                    <MapView
                        restaurants={singleMapData}
                        selectedRestaurant={restaurant}
                    />
                </div>
            </div>
        </div>
    );
}