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

export const fetchProductCatalog = (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const chance = Math.random();
      if (chance < 0.8) {
        resolve([
          { id: 1, name: "Playstation 5 w/ charging base", price: 1200 },
          { id: 2, name: "Logitech A20 X Wireless Headphones", price: 200 },
        ]);
      } else if (chance < 0.9) {
        reject(
          new NetworkError("NetworkError: Failed to fetch product catalog."),
        );
      } else {
        reject(new DataError("DataError: Product catalog data is incomplete."));
      }
    }, 1000);
  });
};

export const fetchProductReviews = (productId: number): Promise<Review[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const chance = Math.random();
      if (chance < 0.8) {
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
      } else if (chance < 0.9) {
        reject(
          new NetworkError(
            `NetworkError: Failed to fetch reviews for product ID ${productId}.`,
          ),
        );
      } else {
        reject(
          new DataError(
            `DataError: Missing review fields for product ID ${productId}.`,
          ),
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
        reject(
          new DataError("DataError: Missing completed data in sales report."),
        );
      }
    }, 1000);
  });
};
