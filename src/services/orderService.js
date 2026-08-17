const STORAGE_KEY = 'artemis_customer_orders';

const simulateDelay = (ms = 400) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const orderService = {
  /**
   * Fetches customer order history from LocalStorage
   * @returns {Promise<Array>} List of orders (empty if no orders placed yet)
   */
  async getOrders() {
    await simulateDelay(300);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // Clean out old dummy orders if present (e.g. ART-84920 or ART-79104)
          const realOrders = parsed.filter(
            (o) => o.id !== 'ART-84920' && o.id !== 'ART-79104'
          );
          if (realOrders.length !== parsed.length) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(realOrders));
          }
          return realOrders;
        }
      }
      return [];
    } catch (e) {
      console.error('Failed to load orders from LocalStorage:', e);
      return [];
    }
  },

  /**
   * Creates and persists a new order upon checkout completion
   * @param {Object} orderData - Order payload
   * @returns {Promise<Object>} Created order object
   */
  async createOrder(orderData) {
    await simulateDelay(450);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const orders = stored ? JSON.parse(stored) : [];

      const randomSuffix = Math.floor(10000 + Math.random() * 90000);
      const newOrder = {
        id: `ART-${randomSuffix}`,
        date: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Confirmed',
        estimatedDelivery: new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        trackingNumber: `AWB${Math.floor(100000000 + Math.random() * 900000000)}`,
        carrier: 'BlueDart Luxury Express',
        paymentMethod:
          orderData.paymentMethod === 'cod' ? 'Cash On Delivery' : 'Prepaid (UPI / Card)',
        subtotal: orderData.subtotal || 0,
        discount: orderData.discount || 0,
        shipping: orderData.shippingFee || 0,
        total: orderData.total || 0,
        shippingAddress: orderData.shippingAddress || {
          name: orderData.name || 'Patron',
          address: orderData.address || '',
          city: orderData.city || '',
          state: orderData.state || 'Gujarat',
          pincode: orderData.pincode || '',
          phone: orderData.phone || '',
        },
        items: (orderData.items || []).map((item) => ({
          id: item.product?.id || item.id,
          title: item.product?.title || item.title,
          price: item.product?.price || item.price,
          mrp: item.product?.mrp || item.mrp || item.price,
          size: item.size || 'L',
          quantity: item.quantity || 1,
          image:
            item.product?.images?.[0] ||
            item.product?.primaryImage ||
            item.image ||
            '/logo.png',
        })),
      };

      const updated = [newOrder, ...orders];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return newOrder;
    } catch (e) {
      console.error('Failed to save order to LocalStorage:', e);
      throw new Error('Order creation failed. Please try again.');
    }
  },

  /**
   * Retrieves an order by its unique ID
   * @param {string} orderId
   * @returns {Promise<Object|null>}
   */
  async getOrderById(orderId) {
    await simulateDelay(200);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const orders = stored ? JSON.parse(stored) : [];
      return orders.find((o) => o.id === orderId) || null;
    } catch (e) {
      console.error('Failed to get order by ID:', e);
      return null;
    }
  },
};

export default orderService;
