import { storage } from "./storage";

export async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length > 0) return;

  const phones = [
    { name: "iPhone 15 Pro Max", nameAr: "ايفون 15 برو ماكس", price: 4999, category: "phone", condition: "new", stock: 5, description: "Latest Apple flagship", descriptionAr: "أحدث إصدار من أبل", batteryHealth: 100, image: null },
    { name: "iPhone 14 Pro", nameAr: "ايفون 14 برو", price: 3299, category: "phone", condition: "used", stock: 3, description: "Previous generation Pro", descriptionAr: "الجيل السابق من برو", batteryHealth: 92, image: null },
    { name: "Samsung Galaxy S24 Ultra", nameAr: "سامسونج جالكسي S24 الترا", price: 4799, category: "phone", condition: "new", stock: 4, description: "Samsung flagship with S-Pen", descriptionAr: "هاتف سامسونج الرائد مع قلم S", batteryHealth: 100, image: null },
    { name: "iPhone 13", nameAr: "ايفون 13", price: 1999, category: "phone", condition: "used", stock: 6, description: "Reliable iPhone 13", descriptionAr: "ايفون 13 موثوق", batteryHealth: 85, image: null },
    { name: "Samsung Galaxy S23", nameAr: "سامسونج جالكسي S23", price: 2499, category: "phone", condition: "used", stock: 2, description: "Samsung S23 in great condition", descriptionAr: "سامسونج S23 بحالة ممتازة", batteryHealth: 88, image: null },
  ];

  const accessories = [
    { name: "MagSafe Charger", nameAr: "شاحن ماجسيف", price: 199, category: "accessory", condition: "new", stock: 15, description: "Apple MagSafe wireless charger", descriptionAr: "شاحن لاسلكي ماجسيف من أبل", batteryHealth: null, image: null },
    { name: "Lightning Cable", nameAr: "كيبل لايتنينج", price: 49, category: "accessory", condition: "new", stock: 30, description: "Original Lightning cable", descriptionAr: "كيبل لايتنينج أصلي", batteryHealth: null, image: null },
    { name: "iPhone Case Clear", nameAr: "كفر ايفون شفاف", price: 79, category: "accessory", condition: "new", stock: 20, description: "Premium clear case", descriptionAr: "كفر شفاف فاخر", batteryHealth: null, image: null },
    { name: "Power Bank 20000mAh", nameAr: "باور بانك 20000", price: 149, category: "accessory", condition: "new", stock: 10, description: "High capacity power bank", descriptionAr: "باور بانك بسعة عالية", batteryHealth: null, image: null },
    { name: "Screen Protector", nameAr: "حماية شاشة", price: 39, category: "accessory", condition: "new", stock: 50, description: "Tempered glass protector", descriptionAr: "حماية شاشة زجاج مقوى", batteryHealth: null, image: null },
  ];

  for (const product of [...phones, ...accessories]) {
    await storage.createProduct(product);
  }

  console.log("Database seeded with sample products");
}
