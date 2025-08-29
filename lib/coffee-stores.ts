import { MapboxType } from "@/types";
import { newSessionToken } from "@/utils/utils";
import { createApi } from 'unsplash-js';
import { setDefaultResultOrder } from 'node:dns';

const transformCoffeeData = (result: MapboxType, imgUrl: string) => {
    return {
        id: result.properties.mapbox_id,
        address: result.properties.full_address || "",
        name: result.properties.name,
        imgUrl,
    };
};

const fetchCoffeeStorePhotos = async (itemsPerPage: number) => {
    const unsplash = createApi({
        accessKey: process.env.UNSPLASH_ACCESS_KEY ?? "",
    });

    try {
        const { response } = await unsplash.search.getPhotos({
            query: 'coffee store',
            page: 1,
            perPage: itemsPerPage || 6,
            orientation: 'landscape',
        });

        const photoURls = (response?.results || []).map(photo => photo.urls.full)

        return photoURls;
    } catch (error) {
        console.error('Error retrieving cofee store photos: ', error);
        return [];
    }
};

export const fetchCoffeeStores = async (longLat: string, limit: number) => {
    setDefaultResultOrder('ipv4first');
    try {
        const response = await fetch(`https://api.mapbox.com/search/searchbox/v1/forward?q=coffee+shop&limit=${limit}&proximity=${longLat}&access_token=${process.env.MAPBOX_API}`);
        const data = await response.json();
        
        const photos = await fetchCoffeeStorePhotos(limit) || "";

        return data?.features?.map((result: MapboxType, index: number) => transformCoffeeData(result, photos[index])) || [];
    } catch (error) {
        console.error('Error while fetching coffee stores: ', error);
        return [];
    } 
};

export const fetchCoffeeStore = async (id: string) => {
    setDefaultResultOrder('ipv4first');
    try {
        debugger;
        const sessionToken = newSessionToken();
        const response = await fetch (`https://api.mapbox.com/search/searchbox/v1/retrieve/${id}?session_token=${sessionToken}&access_token=${process.env.MAPBOX_API}`)
        const data = await response.json();

        const photos = await fetchCoffeeStorePhotos(1) || "";

        const coffeeStore = data?.features?.map((result: MapboxType) => 
            transformCoffeeData(result, photos[0])
        ) || [];

        return coffeeStore.length > 0 ? coffeeStore[0] : {};
    } catch (error) {
        console.error('Error fetching coffee store detail: ', error);
        return {};
    }
};