import {create} from 'zustand';

interface ProductCart {
    id: number;
    quantity: number;
    isSelected: boolean;
}

interface ProductCartStore {
    initialData: ProductCart[];
    addToCart: (id: number) => void;
    changeQuantity: (id: number, newQuantity: number) => void;
    deleteFromCart: (id: number) => void;
    toggleSelected: (id: number) => void;
    deleteAllCart: () => void;
    deleteAllSelected: () => void;
}

export const cartStore = create<ProductCartStore>((set) =>({
    initialData: [],

    addToCart: (id: number) => set((state) => ({
        initialData: [...state.initialData, {
            id: id,
            quantity: 1,
            isSelected: false,
        }]
    })),

    changeQuantity: (id: number, newQuantity: number) => set((state) => ({
        initialData: state.initialData.map((item) => item.id === id ?
            {...item, quantity: newQuantity} : item),
    })),

    deleteFromCart: (id: number) => set((state) => ({
        initialData: state.initialData.filter((item) => item.id !== id),
    })),

    toggleSelected: (id: number) => set((state) => ({
        initialData: state.initialData.map((item) => item.id === id ?
            {...item, isSelected: !item.isSelected} : item),
    })),

    deleteAllCart: () => set({initialData: []}),

    deleteAllSelected: () => set((state) => ({
        initialData: state.initialData.filter((item) => !item.isSelected),
    })),
}));