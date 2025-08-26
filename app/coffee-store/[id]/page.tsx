import Link from "next/link";
import Image from "next/image";
import { fetchCoffeeStore, fetchCoffeeStores } from "@/lib/coffee-stores";
import { CoffeeStoreType } from "@/types";

const getData = async (id: string) => {
    const store = await fetchCoffeeStore(id);
    return store;
};

export const generateStaticParams = async () => {
    const TORONTO_LONG_LAT = '-79.4189023907505%2C43.700793640261324';
    const coffeeStores = await fetchCoffeeStores(TORONTO_LONG_LAT, 6);
    console.log("Coffee Stors: ", coffeeStores);
    return coffeeStores.map((store: CoffeeStoreType) => ({
        id: store.id
    }));
}

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;

    const store = await getData(id);
    const { name = '', address = '', imgUrl = '' } = store;

    return (
        <div className="h-full pb-80">
            <div className="m-auto grid max-w-full px-12 py-12 lg:max-w-6xl lg:grid-cols-2 lg:gap-4">
                <div className="">
                <div className="mb-2 text-lg font-bold">
                    <Link href="/">← Back to home</Link>
                </div>
                <div className="my-4">
                    <h1 className="text-4xl">{name}</h1>
                </div>
                <Image
                    src={
                        imgUrl ||
                        'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80'
                    }
                    width={740}
                    height={360}
                    className="max-h-[420px] min-w-full max-w-full rounded-lg border-2 sepia lg:max-w-[470px] "
                    alt={'Coffee Store Image'}
                    priority
                />
                </div>
                
                <div className={`glass mt-12 flex-col rounded-lg p-4 lg:mt-48`}>
                    {address && (
                        <p className="pl-2">{address}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Page;
