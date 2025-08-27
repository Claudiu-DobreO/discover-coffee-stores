import type { Metadata } from "next";
import Card from '@/components/card.server';
import NearbyCoffeeStores from "@/components/nearby-coffee-stores.client";
import { fetchCoffeeStores } from "@/lib/coffee-stores";
import { CoffeeStoreType } from "@/types";
import { getDomain } from "@/utils/utils";


const getData = async () => {
  if (
    !process.env.MAPBOX_API ||
    !process.env.UNSPLASH_ACCESS_KEY ||
    !process.env.AIRTABLE_TOKEN
  ) {
    throw new Error('One of the API keys is not configured');
  }

  // mapbox api
  const TORONTO_LONG_LAT = '-79.4189023907505%2C43.700793640261324';
  return await fetchCoffeeStores(TORONTO_LONG_LAT, 6);
}

export const metadata: Metadata = {
  title: "Coffee Connoisseur",
  description: "Allows you to discover coffee stores near you",
  metadataBase: getDomain(),
  alternates: {
    canonical: '/'
  }
};

const Home = async () => {
  const coffeeStores = await getData();

  return (
    <div className="font-sans min-h-screen p-8 pb-20 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <NearbyCoffeeStores />

        <div>
          <h2 className="mt-8 pb-8 text-4xl font-bold text-white">Toronto Stores</h2>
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
      </main>
    </div>
  );
};

export default Home;
