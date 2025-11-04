import type { Product, Sale, Purchase, Inventory, AppData, Column } from './types';

// IMPORTANT: Replace this with your Google Apps Script Web App URL
export const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

export const MOCK_DATA: Omit<AppData, 'inventory'> = {
  products: [
    { id: 'P001', name: 'Organic Apples', category: 'Fruits', quantity: 150, sellingPrice: 2.99 },
    { id: 'P002', name: 'Whole Milk', category: 'Dairy', quantity: 80, sellingPrice: 3.49 },
    { id: 'P003', name: 'Sourdough Bread', category: 'Bakery', quantity: 45, sellingPrice: 5.99 },
  ],
  sales: [
    { id: 'S001', date: '2023-06-01', productId: 'P001', productName: 'Organic Apples', quantity: 5, sellingPrice: 2.99, totalPrice: 14.95 },
    { id: 'S002', date: '2023-06-01', productId: 'P002', productName: 'Whole Milk', quantity: 2, sellingPrice: 3.49, totalPrice: 6.98 },
  ],
  purchases: [
    { id: 'PO001', date: '2023-05-15', vendorName: 'Farm Fresh Co.', productId: 'P001', productName: 'Organic Apples', quantity: 100, costPrice: 1.50, totalPurchasePrice: 150.00 },
    { id: 'PO002', date: '2023-05-20', vendorName: 'DairyBest', productId: 'P002', productName: 'Whole Milk', quantity: 50, costPrice: 2.00, totalPurchasePrice: 100.00 },
  ],
};

export const getProductColumns = (): Column<Product>[] => [
  { accessor: 'id', header: 'Product ID' },
  { accessor: 'name', header: 'Product Name' },
  { accessor: 'category', header: 'Product Category' },
  { accessor: 'quantity', header: 'Quantity' },
  { accessor: 'sellingPrice', header: 'Selling Price', render: (item) => `₹${item.sellingPrice.toFixed(2)}` },
];

export const getSaleColumns = (): Column<Sale>[] => [
    { accessor: 'date', header: 'Date' },
    { accessor: 'id', header: 'Sales ID' },
    { accessor: 'productId', header: 'Product ID' },
    { accessor: 'productName', header: 'Product Name' },
    { accessor: 'quantity', header: 'Quantity' },
    { accessor: 'sellingPrice', header: 'Selling Price', render: (item) => `₹${item.sellingPrice.toFixed(2)}` },
    { accessor: 'totalPrice', header: 'Total Price', render: (item) => `₹${item.totalPrice.toFixed(2)}` }
];

export const getPurchaseColumns = (): Column<Purchase>[] => [
    { accessor: 'date', header: 'Date' },
    { accessor: 'id', header: 'Purchase ID' },
    { accessor: 'vendorName', header: 'Vendor Name' },
    { accessor: 'productId', header: 'Product ID' },
    { accessor: 'productName', header: 'Product Name' },
    { accessor: 'quantity', header: 'Quantity Purchased' },
    { accessor: 'costPrice', header: 'Cost Price', render: (item) => `₹${item.costPrice.toFixed(2)}` },
    { accessor: 'totalPurchasePrice', header: 'Total Purchase Price', render: (item) => `₹${item.totalPurchasePrice.toFixed(2)}` }
];

export const getInventoryColumns = (): Column<Inventory>[] => [
  { accessor: 'id', header: 'Product ID' },
  { accessor: 'name', header: 'Product Name' },
  { accessor: 'category', header: 'Category' },
  { accessor: 'initialQuantity', header: 'Initial Quantity' },
  { accessor: 'quantityPurchase', header: 'Quantity Purchase' },
  { accessor: 'quantitySale', header: 'Quantity Sale' },
  { accessor: 'stocks', header: 'Remaining Stocks' },
  { accessor: 'reorderLevel', header: 'Reorder Level' },
  { accessor: 'reorderStatus', header: 'Reorder Status' },
];