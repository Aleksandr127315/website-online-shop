import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../../services/productService';
import { ProductDetails } from './product-details';

export const ProductPage = () => {
	const { id } = useParams();
	const [product, setProduct] = useState(null);
	useEffect(() => {
		productService.getById(id).then(setProduct);
	}, [id]);

	if (!product) return <p>Загрузка....</p>;

	return <ProductDetails product={product} />;
};
