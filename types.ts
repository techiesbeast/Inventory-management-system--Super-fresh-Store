import type { ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  sellingPrice: number;
}

export interface Sale {
  date: string;
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  sellingPrice: number;
  totalPrice: number;
}

export interface Purchase {
  date: string;
  id: string;
  vendorName: string;
  productId: string;
  productName: string;
  quantity: number;
  costPrice: number;
  totalPurchasePrice: number;
}

export interface Inventory {
  id: string;
  name: string;
  category: string;
  initialQuantity: number;
  quantityPurchase: number;
  quantitySale: number;
  stocks: number;
  reorderLevel: number;
  reorderStatus: string;
}

export type DataModel = Product | Sale | Purchase | Inventory;

export type DataKey = 'products' | 'sales' | 'purchases' | 'inventory';

export interface AppData {
  products: Product[];
  sales: Sale[];
  purchases: Purchase[];
  inventory: Inventory[];
}

export interface Column<T> {
  accessor: string;
  header: string;
  render?: (item: T) => ReactNode;
  sortable?: boolean;
  isFormField?: boolean;
}