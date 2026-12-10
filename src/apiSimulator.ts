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
        if (Math.random() < 0.8) {
        resolve([
          {
            productId,
            reviewer: "Ash Ketchum",
            rating: 5,
            comment: "Works great and arrived fast!",
          },
          {
            productId,
            reviewer: "Gary Oak",
            rating: 4,
            comment: "Solid quality for the price.",
          },
        ]);
      } else {
        reject(
          new NetworkError(`NetworkError: Failed to fetch reviews for product ID ${productId}.`)
        );
      }
    }, 1500);
  });
};

export const fetchSalesReport = (): Promise<SalesReport> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const chance = Math.random();
      if (chance < 0.8) {
        resolve({
          totalSales: 54000,
          unitsSold: 120,
          averagePrice: 450,
        });
      } else if (chance < 0.9) {
        reject(new NetworkError("NetworkError: Failed to fetch sales report."));
      } else {
        reject(new DataError("DataError: Missing completed data in sales report."));
      }
    }, 1000);
  });
};

