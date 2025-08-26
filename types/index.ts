export type CoffeeStoreType = {
  id: string;
  name: string;
  imgUrl: string;
  address: string;
};

export type MapboxType = {
    properties: {
        mapbox_id: string;
        name: string;
        full_address: string;
    };
};