export const retryAttempt = <Data>(
  apiCall: () => Promise<Data>,
  retries: number,
  delay: number
): Promise<Data> => {
  return apiCall().catch((error) => {
    if (retries <= 0) {
      return Promise.reject(error);
    }

    console.warn(`Attempt failed (${error.message}). Retrying in ${delay}ms... (${retries} retries left)`);

    return new Promise<Data>((resolve) => {
      setTimeout(() => {
        resolve(retryAttempt(apiCall, retries - 1, delay));
      }, delay);
    });
  });
};
