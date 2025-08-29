import { fetchCoffeeStores } from "@/lib/coffee-stores";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = 'force-dynamic';


export const GET = async (request: NextRequest) => {
    try {
        const searchParams = request.nextUrl.searchParams;
        const longLat = searchParams.get('longLat') || '';
        const limit = searchParams.get('limit') || '';

        if (longLat) {
            const stores = await fetchCoffeeStores(longLat, parseInt(limit, 10));
            return NextResponse.json(stores);
        } else {
            return NextResponse.json(
                { error: 'Missing lat or longitude' },
                { status: 400 }
            );
        }
    } catch (error) {
        console.log('Error getting coffee stores by location: ', error);
        return NextResponse.json(
            { error: `Something went wrong ${error}` }, 
            { status: 500  }
        );
    }
};