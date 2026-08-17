import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ChevronRight,
  Download,
  RotateCw,
  ShoppingBag,
  ExternalLink,
  MapPin,
  CreditCard,
  Sparkles,
  ArrowLeft,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { orderService } from '../services/orderService';

export const MyOrdersPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { addToCart, setIsCartOpen } = useCart();
  const { showToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [trackingModalOrder, setTrackingModalOrder] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const loadOrders = async () => {
      setIsLoading(true);
      try {
        const list = await orderService.getOrders();
        setOrders(list);
      } catch (err) {
        console.error('Error fetching orders:', err);
        showToast('Unable to load order history.', 'error');
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, [showToast]);

  const handleBuyAgain = (item) => {
    addToCart(
      {
        id: item.id,
        title: item.title,
        price: item.price,
        mrp: item.mrp || item.price,
        images: [item.image],
      },
      item.size,
      1
    );
    showToast(`Added ${item.title.slice(0, 20)}... to bag`, 'success');
  };

  const handleDownloadInvoice = (order) => {
    showToast(`Generating official receipt for Order #${order.id}...`, 'info');
    setTimeout(() => {
      showToast(`Invoice for Order #${order.id} downloaded successfully.`, 'success');
    }, 800);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-[10px] font-bold tracking-wider uppercase">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Delivered</span>
          </span>
        );
      case 'In Transit':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 border border-blue-200 rounded-full text-[10px] font-bold tracking-wider uppercase">
            <Truck className="w-3 h-3 text-blue-600 animate-pulse" />
            <span>In Transit</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-[10px] font-bold tracking-wider uppercase">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>Confirmed</span>
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1C1C] py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-neutral-500 flex items-center gap-2 tracking-widest uppercase">
          <Link to="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <span className="text-[#1C1C1C] font-semibold">My Orders & Purchases</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E3DF] pb-6">
          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.25em] font-semibold text-neutral-400 uppercase">
              Artemis Patron Portal
            </span>
            <h1 className="font-serif-luxury text-2xl sm:text-4xl font-normal tracking-[0.12em] uppercase text-[#1C1C1C]">
              Your Order History
            </h1>
            <p className="text-xs text-neutral-600 font-light">
              Review and track your luxury handcrafted apparel, invoices, and expedited shipments.
            </p>
          </div>

          {/* Member Profile Badge */}
          {isAuthenticated && user && (
            <div className="bg-white border border-[#E5E3DF] px-4 py-2 rounded-xs flex items-center gap-3 shrink-0 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#1C1C1C] text-white flex items-center justify-center text-xs font-serif font-bold">
                {user.name?.charAt(0) || 'A'}
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-[#1C1C1C]">{user.name}</div>
                <div className="text-[10px] text-[#0A700A] font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{user.tier || 'VIP Club Member'}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white border border-[#E5E3DF] p-6 space-y-4 animate-pulse">
                <div className="h-6 bg-[#EFECE6] w-1/3 rounded-xs" />
                <div className="h-20 bg-[#F5F4F0] rounded-xs" />
                <div className="h-8 bg-[#EFECE6] w-1/4 rounded-xs" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          /* Empty State */
          <div className="py-20 text-center space-y-5 bg-white border border-[#E5E3DF] p-8 sm:p-12 rounded-xs shadow-xs max-w-xl mx-auto">
            <div className="w-16 h-16 bg-[#F5F4F0] border border-[#E2DFD7] rounded-full flex items-center justify-center mx-auto text-neutral-500">
              <Package className="w-8 h-8 stroke-1" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#1C1C1C] uppercase tracking-wider font-normal">
                No Prior Orders Found
              </h3>
              <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                You haven't placed any orders yet. Discover our latest collection of luxury resortwear, embroidered cottons, and refined linen silhouettes.
              </p>
            </div>
            <button
              onClick={() => navigate('/category/all')}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md cursor-pointer rounded-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Collection</span>
            </button>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-[#E5E3DF] rounded-xs overflow-hidden shadow-xs hover:border-[#1C1C1C] transition-all"
              >
                {/* Order Header Bar */}
                <div className="bg-[#FAF9F6] border-b border-[#E5E3DF] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-medium">
                        Order Placed
                      </span>
                      <span className="font-semibold text-[#1C1C1C]">{order.date}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-medium">
                        Order Reference
                      </span>
                      <span className="font-mono font-bold text-[#1C1C1C]">#{order.id}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-medium">
                        Total Amount
                      </span>
                      <span className="font-bold text-[#1C1C1C]">
                        ₹{order.total?.toLocaleString('en-IN')}.00
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {getStatusBadge(order.status)}
                  </div>
                </div>

                {/* Items Container */}
                <div className="p-4 sm:p-6 divide-y divide-[#EFECE6] space-y-4 sm:space-y-5">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        {/* Thumbnail */}
                        <div className="w-18 h-22 sm:w-20 sm:h-24 bg-[#F5F4F0] border border-[#E5E3DF] overflow-hidden shrink-0 rounded-xs">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Title & Metadata */}
                        <div className="space-y-1.5">
                          <Link
                            to={`/product/${item.id}`}
                            className="font-serif-luxury text-sm font-semibold text-[#1C1C1C] hover:underline line-clamp-2 uppercase"
                          >
                            {item.title}
                          </Link>
                          <div className="text-xs text-neutral-500 font-light flex items-center gap-3">
                            <span>Size: <strong className="text-[#1C1C1C] font-semibold">{item.size}</strong></span>
                            <span>Qty: <strong className="text-[#1C1C1C] font-semibold">{item.quantity}</strong></span>
                          </div>
                          <div className="text-xs font-bold text-[#1C1C1C]">
                            ₹{item.price?.toLocaleString('en-IN')}.00
                          </div>
                        </div>
                      </div>

                      {/* Repurchase button */}
                      <button
                        onClick={() => handleBuyAgain(item)}
                        className="self-start sm:self-center px-4 py-2 bg-[#F5F4F0] hover:bg-[#1C1C1C] text-[#1C1C1C] hover:text-white border border-[#D5D1C7] text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer rounded-xs"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Buy Again</span>
                      </button>
                    </div>
                  ))}
                </div>

                {/* Order Footer Actions & Shipping Details */}
                <div className="bg-[#FAF9F6] border-t border-[#E5E3DF] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                  {/* Address Snippet */}
                  <div className="flex items-start gap-2.5 text-neutral-600 max-w-md">
                    <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#1C1C1C]">
                        {order.shippingAddress?.name}:
                      </span>{' '}
                      {order.shippingAddress?.address}, {order.shippingAddress?.city},{' '}
                      {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
                    </div>
                  </div>

                  {/* Primary Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2.5 self-end md:self-auto">
                    <button
                      onClick={() => handleDownloadInvoice(order)}
                      className="px-4 py-2 bg-white border border-[#D5D1C7] hover:border-black text-[#1C1C1C] text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer rounded-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Invoice</span>
                    </button>

                    {/* Only show Track Shipment for active / non-delivered orders */}
                    {order.status !== 'Delivered' && (
                      <button
                        onClick={() => setTrackingModalOrder(order)}
                        className="px-5 py-2 bg-[#1C1C1C] hover:bg-black text-white text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-sm rounded-xs"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Track Shipment</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Tracking Modal */}
      {trackingModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setTrackingModalOrder(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fade-in"
          />

          <div className="relative bg-[#F9F8F6] w-full max-w-lg border border-[#E5E3DF] shadow-2xl p-6 sm:p-8 space-y-6 z-50 animate-fade-in rounded-xs">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#E5E3DF] pb-4">
              <div>
                <span className="text-[10px] tracking-[0.2em] font-semibold text-neutral-400 uppercase">
                  Shipment Tracking
                </span>
                <h3 className="font-serif-luxury text-lg font-bold text-[#1C1C1C] uppercase">
                  Order #{trackingModalOrder.id}
                </h3>
              </div>
              <button
                onClick={() => setTrackingModalOrder(null)}
                className="p-1 text-neutral-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tracking Milestones */}
            <div className="space-y-4">
              <div className="bg-white p-4 border border-[#E5E3DF] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Carrier:</span>
                  <span className="font-semibold text-[#1C1C1C]">{trackingModalOrder.carrier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">AWB Tracking Number:</span>
                  <span className="font-mono font-bold text-[#1C1C1C]">{trackingModalOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Estimated Delivery:</span>
                  <span className="font-semibold text-[#0A700A]">{trackingModalOrder.estimatedDelivery}</span>
                </div>
              </div>

              {/* Step Progress */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-[#0A700A] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#1C1C1C]">Order Confirmed & Prepared</div>
                    <div className="text-[10px] text-neutral-500">Handcrafted in Gurugram Atelier</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-[#0A700A] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#1C1C1C]">Dispatched via Air Courier</div>
                    <div className="text-[10px] text-neutral-500">In Transit with {trackingModalOrder.carrier}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    trackingModalOrder.status === 'Delivered'
                      ? 'bg-[#0A700A] text-white'
                      : 'bg-neutral-200 text-neutral-500'
                  }`}>
                    <Truck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#1C1C1C]">Out for Delivery</div>
                    <div className="text-[10px] text-neutral-500">Expected by {trackingModalOrder.estimatedDelivery}</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setTrackingModalOrder(null)}
              className="w-full py-3 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-black transition-colors rounded-xs cursor-pointer"
            >
              Close Tracking
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyOrdersPage;
