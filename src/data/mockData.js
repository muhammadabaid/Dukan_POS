// Every array here stands in for a database table. Once SQLite is
// wired up, these get replaced with real queries — the shape stays
// the same so the components don't need to change.

export const categories = ['All', 'Beverages', 'Snacks', 'Dairy', 'Loose Items', 'Household']

export const ICON_LIBRARY = ['🌾', '🍚', '🧂', '🍯', '🫘', '🧈', '🥖', '🌶️', '🧅', '🥔', '🍬', '🧴']

export const initialProducts = [
  { id: 1, name: 'Coca-Cola 500ml', barcode: '8964000123451', category: 'Beverages', costPrice: 90, price: 120, stock: 42, unit: 'piece', isWeighted: false, icon: null },
  { id: 2, name: 'Lays Chips 30g', barcode: '8964000123452', category: 'Snacks', costPrice: 42, price: 60, stock: 8, unit: 'piece', isWeighted: false, icon: null },
  { id: 3, name: 'Olpers Milk 1L', barcode: '8964000123453', category: 'Dairy', costPrice: 280, price: 320, stock: 15, unit: 'piece', isWeighted: false, icon: null },
  { id: 5, name: 'Basmati Rice', barcode: null, category: 'Loose Items', costPrice: 320, price: 380, stock: 60, unit: 'kg', isWeighted: true, icon: '🍚' },
  { id: 6, name: 'Sugar', barcode: null, category: 'Loose Items', costPrice: 145, price: 165, stock: 45, unit: 'kg', isWeighted: true, icon: '🧂' },
  { id: 7, name: 'Atta (Flour)', barcode: null, category: 'Loose Items', costPrice: 128, price: 145, stock: 3, unit: 'kg', isWeighted: true, icon: '🌾' },
  { id: 8, name: 'Surf Excel 1kg', barcode: '8964000123455', category: 'Household', costPrice: 410, price: 480, stock: 12, unit: 'piece', isWeighted: false, icon: null },
  { id: 9, name: 'Kurkure 45g', barcode: '8964000123456', category: 'Snacks', costPrice: 38, price: 50, stock: 25, unit: 'piece', isWeighted: false, icon: null },
  { id: 11, name: 'Red Chili Powder', barcode: null, category: 'Loose Items', costPrice: 760, price: 900, stock: 5, unit: 'kg', isWeighted: true, icon: '🌶️' },
]

export const initialCustomers = [
  { id: 1, name: 'Imran Sheikh', phone: '0301-2345678', address: 'Street 4, Model Town', balance: 4200, limit: 5000, history: [
    { type: 'sale', amount: 1200, date: '2026-07-18' },
    { type: 'sale', amount: 3000, date: '2026-07-20' },
  ] },
  { id: 2, name: 'Rukhsana Bibi', phone: '0333-8891234', address: 'House 12, Gulshan Colony', balance: 850, limit: 3000, history: [
    { type: 'sale', amount: 1500, date: '2026-07-15' },
    { type: 'payment', amount: 650, date: '2026-07-19' },
  ] },
  { id: 3, name: 'Zafar Iqbal', phone: '0345-1122334', address: 'Shop Street, Near Masjid', balance: 9600, limit: 8000, history: [
    { type: 'sale', amount: 9600, date: '2026-07-10' },
  ] },
]

export const salesHistory = [
  { id: 'S-1042', date: '2026-07-24 11:12', cashier: 'Ahmed', items: 4, total: 860, method: 'cash' },
  { id: 'S-1041', date: '2026-07-24 10:47', cashier: 'Bilal', items: 2, total: 320, method: 'udhaar', customer: 'Imran Sheikh' },
  { id: 'S-1040', date: '2026-07-23 18:30', cashier: 'Ahmed', items: 7, total: 2140, method: 'card' },
  { id: 'S-1039', date: '2026-07-23 16:05', cashier: 'Bilal', items: 1, total: 165, method: 'cash' },
  { id: 'S-1038', date: '2026-07-22 09:20', cashier: 'Ahmed', items: 5, total: 990, method: 'udhaar', customer: 'Rukhsana Bibi' },
]

export const itemPerformance = [
  { name: 'Coca-Cola 500ml', qtySold: 210, profit: 6300 },
  { name: 'Basmati Rice', qtySold: 88, profit: 5280 },
  { name: 'Sugar', qtySold: 140, profit: 2800 },
  { name: 'Kurkure 45g', qtySold: 15, profit: 180 },
  { name: 'Atta (Flour)', qtySold: 9, profit: 153 },
]
