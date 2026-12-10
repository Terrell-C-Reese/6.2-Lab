import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./src/apiSimulator";
import { NetworkError, DataError } from "./src/errors";
import { retryAttempt } from "./src/attemptRetries";

const runDashboard = (): void => {
  console.log("Loading e-commerce dashboard...\n");

  // 1. Fetch Product Catalog (up to 3 retries, 500ms delay)
  retryAttempt(() => fetchProductCatalog(), 3, 500)
    .then((products) => {
      console.log("=== Product Catalog ===");
      products.forEach((product) => {
        console.log(`- ${product.name} (ID: ${product.id}): $${product.price}`);
      });
      console.log("");

      // 2. Fetch Reviews for each product using its product.id
      const reviewPromises = products.map((product) =>
        retryAttempt(() => fetchProductReviews(product.id), 3, 500)
          .then((reviews) => {
            console.log(`=== Reviews for ${product.name} ===`);
            reviews.forEach((review) => {
              console.log(
                `  * ${review.reviewer} (${review.rating}/5): "${review.comment}"`
              );
            });
          })
          .catch((error) => {
            if (error instanceof NetworkError) {
              console.error(`[Network Issue] ${error.message}`);
            } else if (error instanceof DataError) {
              console.error(`[Data Issue] ${error.message}`);
            } else {
              console.error(`Failed to fetch reviews for ${product.name}:`, error);
            }
          })
      );

      return Promise.all(reviewPromises);
    })
    .then(() => {
      console.log("");

      // 3. Fetch Sales Report after products and reviews complete
      return retryAttempt(() => fetchSalesReport(), 3, 500)
        .then((report) => {
          console.log("=== Sales Report ===");
          console.log(`Total Sales: $${report.totalSales}`);
          console.log(`Units Sold: ${report.unitsSold}`);
          console.log(`Average Price: $${report.averagePrice}`);
        })
        .catch((error) => {
          if (error instanceof NetworkError) {
            console.error(`[Network Issue] ${error.message}`);
          } else if (error instanceof DataError) {
            console.error(`[Data Issue] ${error.message}`);
          } else {
            console.error("Failed to fetch sales report:", error);
          }
        });
    })
    .catch((error) => {
      // Catches critical failure if fetchProductCatalog fails after all 3 retries
      if (error instanceof NetworkError) {
        console.error(`[Network Issue] ${error.message}`);
      } else if (error instanceof DataError) {
        console.error(`[Data Issue] ${error.message}`);
      } else {
        console.error("Failed to fetch product catalog:", error);
      }
    })
    .finally(() => {
      console.log("All API calls have been attempted.");
    });
};

runDashboard();

