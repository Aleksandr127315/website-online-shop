import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../../components';
import { FiHeart } from 'react-icons/fi';

export const ProductCard = ({ product }) => {
	const [isFavorite, setIsFavorite] = useState(false);
	return (
		<li className="flex flex-col border rounded-2xl p-4 w-80 transition bg-white hover:shadow-xl hover:-translate-y-1">
			<Link to={`/product/${product.id}`}>
				<div className="relative">
					<img
						src={product.image}
						alt={product.name}
						className="w-full  h-56 rounded-xl  object-cover"
					/>
					<FiHeart
						onClick={(e) => {
							e.preventDefault();
							setIsFavorite(!isFavorite);
						}}
						className={`
      absolute top-1 right-1 h-8 w-8 cursor-pointer transition ${isFavorite ? 'text-black' : 'text-white hover:text-gray-500'}`}
					/>
				</div>
				<h3 className="mt-4 text-center font-medium text-base line-clamp-2">
					{product.name}
				</h3>
				<span className="mt-2 text-center text-2xl font-bold">
					{product.price} руб
				</span>
				<span className="block mt-1 text-sm text-gray-500 text-center">
					{product.floor === 'unisex'
						? 'Unisex'
						: product.floor === 'man'
							? 'Man'
							: 'Wooman'}
				</span>
			</Link>
		</li>
	);
};
