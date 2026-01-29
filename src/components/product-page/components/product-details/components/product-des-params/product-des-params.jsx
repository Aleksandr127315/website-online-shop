export const ProductDesParams = ({ product }) => {
	return (
		<>
			<h1 className="text-3xl font-semibold leading-tight">{product.name}</h1>
			<p className="text-2xl font-bold mt-4">
				Цена: <b>{product.price} ₽</b>
			</p>
			<span className="inline-block mt-2 text-sm text-gray-500">
				{product.floor === 'unisex' ? 'Unisex' : product.floor}
			</span>
			<div className="mt-6 space-y-2 text-sm text-gray-600">
				<p>
					<span className="font-medium">Цвет:</span>
					{product.description.color}
				</p>
				<p>
					<span className="font-medium">Страна отшива:</span>
					{product.description.country}
				</p>
				<p>
					<span className="font-medium">Материал:</span>
					{product.description.textile}
				</p>
			</div>
		</>
	);
};
