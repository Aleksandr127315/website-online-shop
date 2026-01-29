export const ProductDesSize = ({ title, product, selectedSize, setSelectedSize }) => {
	return (
		<div className="mt-8">
			<h3 className="mb-3 text-sm font-medium">{title}</h3>

			<div className="flex gap-4 flex justify-center">
				{product.sizes.map((size) => (
					<button
						key={size.id}
						disabled={size.count === 0}
						onClick={() => setSelectedSize(size.name)}
						className={`
					w-12 h-12 border rounded-xl text-sm transition
					${size.count === 0 ? 'opacity-40 cursor-not-allowed' : selectedSize === size.name ? 'border-black bg-black text-white' : 'border-gray-300 text-gray-800 hover:border-black'}
				`}
					>
						{size.name}
					</button>
				))}
			</div>
		</div>
	);
};
