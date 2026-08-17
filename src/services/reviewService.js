const STORAGE_KEY = 'artemis_customer_reviews';

/**
 * Simulates realistic asynchronous server network latency
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise<void>}
 */
export const simulateDelay = (ms = 400) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Service Layer for Artemis Customer Reviews Management
 */
export const reviewService = {
  /**
   * Fetches reviews from LocalStorage or seeds with defaults if empty
   * @param {Array} defaultReviews - Default seed reviews array
   * @returns {Promise<Array>} List of reviews
   */
  async getReviews(defaultReviews = []) {
    await simulateDelay(300);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      // Seed with initial default reviews if nothing in storage
      if (defaultReviews && defaultReviews.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultReviews));
        return defaultReviews;
      }
      return [];
    } catch (error) {
      console.error('Failed to load reviews from LocalStorage:', error);
      return defaultReviews || [];
    }
  },

  /**
   * Prepends a new verified customer review to storage
   * @param {Object} newReview - Review payload object
   * @returns {Promise<Object>} The created review
   */
  async addReview(newReview) {
    await simulateDelay(450);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const currentReviews = stored ? JSON.parse(stored) : [];
      
      const enrichedReview = {
        id: newReview.id || `rev-${Date.now()}`,
        author: newReview.author || 'Anonymous Patron',
        rating: Number(newReview.rating) || 5,
        title: newReview.title || '',
        comment: newReview.comment || '',
        photo: newReview.photo || null,
        date: newReview.date || 'Just now',
        verified: newReview.verified !== undefined ? newReview.verified : true,
        createdAt: new Date().toISOString(),
      };

      const updatedList = [enrichedReview, ...currentReviews];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));

      return enrichedReview;
    } catch (error) {
      console.error('Failed to save review in LocalStorage:', error);
      throw new Error('Unable to submit review. Please try again.');
    }
  },

  /**
   * Deletes a review by ID from LocalStorage
   * @param {string|number} reviewId - Review ID to delete
   * @returns {Promise<{success: boolean, id: string|number}>}
   */
  async deleteReview(reviewId) {
    await simulateDelay(350);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const currentReviews = stored ? JSON.parse(stored) : [];
      
      const filtered = currentReviews.filter((item) => String(item.id) !== String(reviewId));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

      return { success: true, id: reviewId };
    } catch (error) {
      console.error('Failed to delete review from LocalStorage:', error);
      throw new Error('Unable to delete review. Please try again.');
    }
  },
};

export default reviewService;
