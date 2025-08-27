import type { FieldSet, Record as AirtableRecord } from "airtable";

export type MinifiedCoffeeStore = CoffeeStoreType & { recordId: string };

export type CoffeeStoreType = {
  id: string;
  name: string;
  imgUrl: string;
  address: string;
  voting: number;
};

export type MapboxType = {
    properties: {
        mapbox_id: string;
        name: string;
        full_address: string;
    };
};

export type AirtableRecordType = AirtableRecord<FieldSet>;

export type ServerParamsType = {
  params: { id: string };
  searchParams: { id: string };
};