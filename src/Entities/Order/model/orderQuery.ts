import { useMutation } from '@tanstack/react-query';
import { addOrder } from './orderApi';
import {cartStore} from '@/Entities/CartProduct/model/CartStore.ts';

export const useAddOrder = () => {
    return useMutation({
        mutationKey: ['add-order'],
        mutationFn: addOrder,
        onSuccess: () => cartStore.getState().deleteAllSelected(),
    });
};