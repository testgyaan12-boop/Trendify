"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    size: string;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (id: number, size: string) => void;
    updateItemQuantity: (id: number, size: string, quantity: number) => void;
    clearCart: () => void;
    getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            setItems(JSON.parse(storedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
    }, [items]);

    const addItem = (itemToAdd: CartItem) => {
        setItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === itemToAdd.id && item.size === itemToAdd.size);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === itemToAdd.id && item.size === itemToAdd.size
                        ? { ...item, quantity: item.quantity + itemToAdd.quantity }
                        : item
                );
            }
            return [...prevItems, itemToAdd];
        });
    };

    const removeItem = (id: number, size: string) => {
        setItems(prevItems => prevItems.filter(item => !(item.id === id && item.size === size)));
    };

    const updateItemQuantity = (id: number, size: string, quantity: number) => {
        if (quantity <= 0) {
            removeItem(id, size);
            return;
        }
        setItems(prevItems =>
            prevItems.map(item =>
                item.id === id && item.size === size ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const getTotalPrice = () => {
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateItemQuantity, clearCart, getTotalPrice }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
