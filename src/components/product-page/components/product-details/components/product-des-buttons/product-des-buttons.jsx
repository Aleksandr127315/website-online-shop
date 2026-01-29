import { Button } from '../../../../../button/button';
import { FiHeart } from 'react-icons/fi';

export const ProductDesButtons = ({ inCart, setInCart, setIsFavorite, isFavorite }) => {
	return (
		<div className="mt-6 flex gap-4 justify-center">
			<Button variant="secondary" onClick={() => setInCart(!inCart)}>
				{inCart ? 'В корзине' : 'Добавить в корзину'}
			</Button>
			<button
				onClick={() => setIsFavorite(!isFavorite)}
				className={`text-3xl transition-color ${isFavorite ? 'text-black' : 'text-gray-400'}`}
			>
				<FiHeart />
			</button>
		</div>
	);
};
