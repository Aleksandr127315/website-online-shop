import { Button } from '../button/button';

export const ProductDetails = ({ product }) => {
	if (!product) return null;
	return (
		<div className="flex flex-col flex-center items-center">
			<img src={product.image} alt={product.name} className="h-100 m-5 rounded" />
			<h1 className="text-2xl font-bold m-4">{product.name}</h1>
			<p className="text-xl mb-2">
				Цена: <b>{product.price} ₽</b>
			</p>
			<p className="text-gray-700 mb-4">Для кого: {product.floor}</p>
			<h2 className="text-lg font-semibold mb-2">Характеристики:</h2>
			<p className="text-gray-600">Цвет: {product.description.color}</p>
			<p className="text-gray-600">Страна отшива: {product.description.country}</p>
			<p className="text-gray-600">Материал: {product.description.textile}</p>
			<Button>Добавить в корзину</Button>
			<Button>Добавитьв избранное</Button>
			<p>Описание товара</p>
		</div>
	);
};
