export const ProductDesImage = ({ product }) => {
	return (
		<div className="w-full">
			<img
				src={product.image}
				alt={product.name}
				className="w-full object-cover rounded-2xl "
			/>
		</div>
	);
};
