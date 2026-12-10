import { NetworkError, DataError } from "./errors";

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface Review {
  productId: number;
  reviewer: string;
  rating: number;
  comment: string;
}

export interface SalesReport {
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}

export const fetchProductCatalog = (): Promise<{ id: number; name: string; price: number }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { id: 1, name: "Laptop", price: 1200 },
            { id: 2, name: "Headphones", price: 200 },
        ]);
        } else {
        reject("Failed to fetch product catalog");
        }
    }, 1000);
    });
};

export const fetchProductReviews = (): Promise<{ productId: number; review: string }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {














