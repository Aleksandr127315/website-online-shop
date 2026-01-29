import { useState, useEffect } from 'react';
import { productService } from '../../services/productService';
import { ProductCard } from './components';
import { ProductCardSkeleton } from '../../components';
export const Main = () => {
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		productService.getAll().then((data) => {
			setProducts(data);
			setIsLoading(false);
		});
	}, []);

	return (
		<section className="my-8">
			<h1 className="pb-8 text-4xl">Каталог Товаров</h1>
			<ul className="my-4 flex flex-wrap justify-center gap-10 w-max-400">
				{isLoading
					? Array.from({ length: 6 }).map((_, i) => (
							<ProductCardSkeleton key={i} />
						))
					: products.map((product) => (
							<ProductCard product={product} key={product.id} />
						))}
			</ul>
		</section>
	);
};
