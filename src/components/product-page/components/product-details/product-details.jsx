import { useState } from 'react';
import {
	ProductDesButtons,
	ProductDesContent,
	ProductDesSize,
	ProductDesParams,
	ProductDesImage,
} from './components';
import { ProductPageSkeleton } from '../../../skeleton/product-page-skeleton';
export const ProductDetails = ({ product }) => {
	const [inCart, setInCart] = useState(false);
	const [isFavorite, setIsFavorite] = useState(false);
	const [isOpenDesContent, setIsOpenDesContent] = useState(false);
	const [selectedSize, setSelectedSize] = useState(null);
	if (!product) return <ProductPageSkeleton />;
	return (
		<div className="max-w-[1400px] mx-auto px-4 py-10">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-10">
				<ProductDesImage product={product} />
				<div>
					<ProductDesParams product={product} />
					<ProductDesSize
						title="Размеры"
						product={product}
						selectedSize={selectedSize}
						setSelectedSize={setSelectedSize}
					/>
					<ProductDesButtons
						inCart={inCart}
						setInCart={setInCart}
						isFavorite={isFavorite}
						setIsFavorite={setIsFavorite}
						selectedSize={selectedSize}
					/>
					<ProductDesContent
						product={product}
						isOpenDesContent={isOpenDesContent}
						setIsOpenDesContent={setIsOpenDesContent}
					/>
				</div>
			</div>
		</div>
	);
};
