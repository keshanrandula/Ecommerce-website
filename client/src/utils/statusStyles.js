/**
 * O(1) Lookup Table for Order Status Badge Classes
 * Shared across Artisan Dashboard, Artisan Orders, and Admin consoles.
 */
const ORDER_STATUS_STYLE_MAP = {
  Pending: 'bg-amber-100 text-amber-800 border-amber-300',
  Processing: 'bg-amber-100 text-amber-800 border-amber-200',
  'In Production': 'bg-blue-100 text-blue-800 border-blue-300',
  Dispatched: 'bg-purple-100 text-purple-800 border-purple-300',
  Shipped: 'bg-blue-100 text-blue-800 border-blue-200',
  Delivered: 'bg-green/10 text-green border-green/30',
  Cancelled: 'bg-rose-100 text-rose-800 border-rose-300',
};

export const getOrderStatusBadge = (status) =>
  ORDER_STATUS_STYLE_MAP[status] || 'bg-cream text-brandText border-cream-dark';
