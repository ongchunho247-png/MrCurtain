export const PRICE_TIER_COLORS: Record<string, string> = {
  Basic: 'bg-stone-100/90 text-stone-600',
  'Basic+': 'bg-stone-100/90 text-stone-700',
  Premium: 'bg-amber-50/90 text-amber-700',
  Signature: 'bg-stone-900/80 text-white',
};

export const SAMPLE_STATUS_LABEL: Record<string, string> = {
  available: 'Có mẫu',
  limited: 'Mẫu giới hạn',
  unavailable: 'Hết mẫu',
  unknown: '–',
};

export const STOCK_STATUS_LABEL: Record<string, string> = {
  available: 'Có hàng',
  check_before_order: 'Kiểm tra trước',
  out_of_stock: 'Hết hàng',
  discontinued: 'Ngừng sản xuất',
  unknown: '–',
};
