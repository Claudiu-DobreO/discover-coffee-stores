import { AirtableRecordType, CoffeeStoreType, MinifiedCoffeeStore } from '@/types';
import Airtable from 'airtable';

Airtable.configure({
    endpointUrl: 'https://api.airtable.com',
    apiKey: process.env.AIRTABLE_TOKEN
});

const base = Airtable.base('appPclXVFbP7v0Xel');
const table = base('coffee-stores');

const getMinifiedRecords = (
  records: ReadonlyArray<AirtableRecordType>
): MinifiedCoffeeStore[] => {
  return records.map((record) => ({
    recordId: record.id,
    ...(record.fields as CoffeeStoreType), // <-- single safe cast
  }));
};

const findRecordByFilter = async (id: string) => {
    const findRecords = await table
        .select({
            filterByFormula: `id="${id}"`
        }).firstPage();

    return getMinifiedRecords(findRecords);
};

export const createCoffeeStore = async (coffeeStore: CoffeeStoreType, id: string) => {
    if (!id) {
        console.error("Store id is missing");
        return;
    }

    const { name, address, voting = 0, imgUrl } = coffeeStore;

    try {
        const records = await findRecordByFilter(id);

        if (records.length === 0) {
            const createRecords = await table.create([
                {
                    fields: {
                        id, 
                        name,
                        address,
                        voting,
                        imgUrl,
                    }
                }
            ]);
        
            if (createRecords.length > 0) {
                console.log(`Created store with id ${id}`);
                return getMinifiedRecords(createRecords);
            }
        } else {
            console.log("Coffee Store exists");
            return records;
        }
    } catch (error) {
        console.error("Error finding or create a coffee store: ", error);
    }
};

export const updateCoffeeStore = async (id: string) => {
    if (!id) {
        console.error("Store id is missing");
        return;
    }

    try {
        const records = await findRecordByFilter(id);

        if (records.length !== 0) {
            const record = records[0];
            const updatedVoting = record.voting + 1;
            const updateRecords = await table.update([
                {
                    id: record.recordId,
                    fields: {
                        voting: updatedVoting
                    }
                }
            ]);
        
            if (updateRecords.length > 0) {
                console.log(`Updated store with id ${id}`);
                return getMinifiedRecords(Array.from(updateRecords));
            }
        } else {
            console.log("Coffee Store does not exist");
            return records;
        }
    } catch (error) {
        console.error("Error upvoting a coffee store: ", error);
    }
};