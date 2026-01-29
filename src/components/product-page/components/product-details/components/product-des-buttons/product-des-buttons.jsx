import { Button } from '../../../../../button/button';
import { FiHeart } from 'react-icons/fi';

export const ProductDesButtons = ({
	inCart,
	setInCart,
	setIsFavorite,
	isFavorite,
	selectedSize,
}) => {
	return (
		<div className="mt-6 flex gap-4 justify-center">
			<Button
				disabled={!selectedSize}
				variant="secondary"
				onClick={() => setInCart(!inCart)}
			>
				{selectedSize
					? `Добавить в корзину (размер${selectedSize})`
					: 'Выберете размер'}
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
