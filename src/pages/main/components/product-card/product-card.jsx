import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../../components';
import { FiHeart } from 'react-icons/fi';

export const ProductCard = ({ product }) => {
	const [isFavorite, setIsFavorite] = useState(false);
	return (
		<li
			key={product.id}
			className="flex flex-col items-center border rounded-xl p-4 w-90"
		>
			<Link
				to={`/product/${product.id}`}
				className="flex flex-col items-center text-center"
			>
				<img
					src={product.image}
					alt={product.name}
					className="w-84 rounded-xl mb-2"
				/>
				<span className="font-semibold">{product.name}</span>
				<span className="text-gray-800">{product.price} руб</span>
			</Link>
			<div className="flex items-center mt-4" product={product}>
				<Button variant="secondary" className="mr-6">
					Добавить в корзину
				</Button>
				<FiHeart
					onClick={() => setIsFavorite(!isFavorite)}
					className={`h-8 w-8  cursor-pointer transition-colors ${
						isFavorite ? 'text-black' : 'text-gray-200'
					}`}
				/>
			</div>
		</li>
	);
};
