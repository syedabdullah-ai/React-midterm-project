const extensions = ['jpeg', 'jpg', 'webp', 'jpg', 'jpg', 'jpg', 'jpg', 'jpg', 'jpg', 'jpg'];

// Original 10 sample catalog images and advertised starting price.
export const products = extensions.map((extension, index) => ({
  id: index + 1,
  name: 'Express Delivery · Option ' + String(index + 1).padStart(2, '0'),
  price: 10,
  image: process.env.PUBLIC_URL + '/assets/images/home/' + (index + 1) + '.' + extension,
}));

export const money = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
export const productById = id => products.find(product => product.id === Number(id));
