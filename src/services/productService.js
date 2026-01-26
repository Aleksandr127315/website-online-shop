import { products } from '../mock/products';

export const productService = {
	getAll() {
		return Promise.resolve(products);
	},
	getById(id) {
		return Promise.resolve(products.find((p) => p.id === Number(id)));
	},
};
