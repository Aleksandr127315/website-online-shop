import { useState, useEffect } from 'react';
import { productService } from '../../services/productService';
import { ProductCard } from './components';
export const Main = () => {
	const [products, setProducts] = useState([]);

	useEffect(() => {
		productService.getAll().then((data) => {
			setProducts(data);
		});
	}, []);

	return (
		<section className="my-8">
			<h1 className="pb-8 text-4xl">Главаная</h1>
			<ul className="my-4 flex flex-wrap justify-center gap-10 w-max-400">
				{products.map((product) => (
					<ProductCard product={product} key={product.id} />
				))}
			</ul>
		</section>
	);
};
