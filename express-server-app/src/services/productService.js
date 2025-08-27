const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, '../data/products.json');

class ProductService {
    constructor() {
        this.products = this.loadProducts();
        this.lastId = this.products.length > 0 ? Math.max(...this.products.map(p => Number(p.id))) : 0;
    }

    loadProducts() {
        if (fs.existsSync(productsFilePath)) {
            const data = fs.readFileSync(productsFilePath);
            return JSON.parse(data);
        }
        return [];
    }

    saveProducts() {
        fs.writeFileSync(productsFilePath, JSON.stringify(this.products, null, 2));
    }

    getAllProducts() {
        return this.products;
    }

    getProductById(id) {
        return this.products.find(product => product.id == id);
    }

    addProduct(product) {
        this.lastId += 1;
        const newProduct = {
            id: this.lastId.toString(),
            title: product.title,
            description: product.description,
            code: product.code,
            price: product.price,
            status: product.status,
            stock: product.stock,
            category: product.category,
            thumbnails: Array.isArray(product.thumbnails) ? product.thumbnails : []
        };
        this.products.push(newProduct);
        this.saveProducts();
        return newProduct;
    }

    updateProduct(id, updatedProduct) {
        const index = this.products.findIndex(product => product.id == id);
        if (index !== -1) {
            // No permitir modificar el id
            const { id: _, ...rest } = updatedProduct;
            this.products[index] = { ...this.products[index], ...rest };
            this.saveProducts();
            return this.products[index];
        }
        return null;
    }

    deleteProduct(id) {
        const index = this.products.findIndex(product => product.id == id);
        if (index !== -1) {
            const deletedProduct = this.products.splice(index, 1);
            this.saveProducts();
            return deletedProduct[0];
        }
        return null;
    }
}

module.exports = new ProductService();