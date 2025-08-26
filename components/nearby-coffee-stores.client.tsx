'use client';

import { useEffect, useState } from "react";
import Banner from "./banner.client";
import Card from './card.server';
import useTrackLocation  from "@/hooks/useTrackLocation";
import { CoffeeStoreType } from "@/types";

const NearbyCoffeeStores = () => {
    const { 
        handleTrackLocation, 
        isFindingLocation, 
        locationErrorMsg, 
        longLat,
    } = useTrackLocation();
    const [coffeeStores, setCoffeeStores] = useState([]);

    const handleOnClick = () => {
      handleTrackLocation();  
    }
    
    useEffect(() => {
        if (!longLat) return;

        const fetchStores = async () => {
            try {
                const limit = 10;
                const response = await fetch(`/api/getCoffeeStoresByLocation/?longLat=${longLat}&limit=${limit}`)
                const stores = await response.json();
                console.log("Stores: ", stores);
                setCoffeeStores(stores);
            } catch (error) {
                console.log("Error getting stores by location: ", error);
            }
        }

        fetchStores();
    }, [longLat]);

    return (
        <div>
            <Banner handleOnClick={handleOnClick} buttonText={isFindingLocation ? 'Locating...' : 'View stores nearby'} />
        
            {locationErrorMsg && <p>{locationErrorMsg}</p>}

            {coffeeStores.length > 0 && (
                <div>
                    <h2 className="mt-8 pb-8 text-4xl font-bold text-white">Stores Near Me</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-2 lg:grid-cols-3 lg:gap-6">
                        {coffeeStores.map((store: CoffeeStoreType) => (
                        <Card 
                            key={store.id}
                            name={store.name} 
                            imgUrl={store.imgUrl} 
                            href={`/coffee-store/${store.id}`}
                        />
                        )) }
                    </div>
                </div>
            )}

        </div>
    );
};

export default NearbyCoffeeStores;
