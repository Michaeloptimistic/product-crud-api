// In-memory storage: data resets whenever the server restarts
const products = [
  {
    id: 1,
    name: 'Laptop',
    description: '15-inch laptop',
    price: 450000,
    quantity: 10,
  },
];
let nextId = 2;

const findAll = () => products;

const findById = (id) => products.find((product) => product.id === id);

const create = (data) => {
  const now = new Date().toISOString();
  const product = { id: nextId++, ...data, createdAt: now, updatedAt: now };
  products.push(product);
  return product;
};

const update = (id, data) => {
  const product = findById(id);
  if (!product) return null;

  Object.assign(product, data, { updatedAt: new Date().toISOString() });
  return product;
};

const remove = (id) => {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return null;

  return products.splice(index, 1)[0];
};

module.exports = { findAll, findById, create, update, remove };
