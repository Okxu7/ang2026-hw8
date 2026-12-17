// In-memory storage for products
let products = [];
let nextId = 1;

// Initialize with 10 sample products
function initializeProducts() {
    const sampleProducts = [
        { name: 'Laptop', price: 999.99 },
        { name: 'Smartphone', price: 599.99 },
        { name: 'Headphones', price: 149.99 },
        { name: 'Keyboard', price: 79.99 },
        { name: 'Mouse', price: 39.99 },
        { name: 'Monitor', price: 299.99 },
        { name: 'Tablet', price: 399.99 },
        { name: 'Camera', price: 799.99 },
        { name: 'Speaker', price: 129.99 },
        { name: 'Microphone', price: 89.99 }
    ];

    products = sampleProducts.map(product => ({
        id: nextId++,
        ...product
    }));
}

// Product model functions
const Product = {
    // Get all products
    getAll: () => products,

    // Get product by ID
    getById: (id) => products.find(product => product.id === parseInt(id)),

    // Create new product
    create: (productData) => {
        const newProduct = {
            id: nextId++,
            name: productData.name,
            price: parseFloat(productData.price)
        };
        products.push(newProduct);
        return newProduct;
    },

    // Update product by ID
    update: (id, productData) => {
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index === -1) return null;

        products[index] = {
            id: parseInt(id),
            name: productData.name || products[index].name,
            price: productData.price !== undefined ? parseFloat(productData.price) : products[index].price
        };
        return products[index];
    },

    // Delete product by ID
    delete: (id) => {
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index === -1) return null;

        const deletedProduct = products[index];
        products.splice(index, 1);
        return deletedProduct;
    },

    // Initialize products on server start
    initialize: initializeProducts
};

module.exports = Product;
