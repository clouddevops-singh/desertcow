export const cities = ['Udaipur', 'Jodhpur', 'Jaipur'];
export const catalog = [
  { id: 'ghee-250', size: '250 ml', pricePaise: 59900, label: 'A little everyday goodness', hindi: 'हर दिन की छोटी शुरुआत', volumeMl: 250 },
  { id: 'ghee-500', size: '500 ml', pricePaise: 109900, label: 'For the family table', hindi: 'परिवार के स्वाद के लिए', volumeMl: 500 },
  { id: 'ghee-1000', size: '1 litre', pricePaise: 179900, label: 'A generous helping of home', hindi: 'घर के लिए भरपूर स्वाद', volumeMl: 1000 }
];
export function deliveryCity(input) {
  return typeof input === 'string' ? cities.find(city => city.toLowerCase() === input.trim().toLowerCase()) : undefined;
}
export function quote(input) {
  if (!input || !Array.isArray(input.items) || input.items.length === 0 || input.items.length > 3) throw new Error('Choose between one and three jar sizes.');
  const city = deliveryCity(input.city);
  if (!city) throw new Error('Choose Udaipur, Jodhpur or Jaipur for the launch preview.');
  if (!['prepaid', 'cod', 'whatsapp'].includes(input.paymentMethod)) throw new Error('Choose a supported payment preference.');
  const seen = new Set();
  const items = input.items.map(item => {
    if (!item || typeof item !== 'object') throw new Error('Invalid cart item.');
    const product = catalog.find(p => p.id === item.productId);
    if (!product || seen.has(product.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) throw new Error('Invalid product or quantity. Maximum 10 jars of each size.');
    seen.add(product.id);
    return { productId: product.id, size: product.size, quantity: item.quantity, unitPricePaise: product.pricePaise, lineTotalPaise: product.pricePaise * item.quantity };
  });
  return { items, city, paymentMethod: input.paymentMethod, subtotalPaise: items.reduce((sum, item) => sum + item.lineTotalPaise, 0), deliveryPaise: null, taxTreatment: 'pending', payablePaise: null, mode: 'preview', message: 'Preview only. No order is placed and no payment is collected. Delivery charges and tax treatment will be confirmed before launch.' };
}
