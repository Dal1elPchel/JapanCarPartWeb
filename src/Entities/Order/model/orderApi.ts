import HttpClient from '@/Shared/api/HttpClient';

export interface Order {
    clientPhoneNumber: string;
    clientName: string;
    items: {
        partId: number;
        partQuantity: number;
    }[];
    vin?: string;
}

export const addOrder = (params: Order) => {
    return HttpClient.post('api/orders', params);
};