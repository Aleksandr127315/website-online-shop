export const ProductDesContent = ({ setIsOpenDesContent, isOpenDesContent, product }) => {
	return (
		<div className="mt-8 border-t pt-4">
			<button
				onClick={() => setIsOpenDesContent(!isOpenDesContent)}
				className="flex items-center justify-between w-full text-left text-lg font-medium text-gray-800 hover:text-black transition-colors"
			>
				<span>{isOpenDesContent ? 'Скрыть описание' : 'Показать описание '}</span>
				<span className="ml-2 text-gray-700">{isOpenDesContent ? '▲' : '▼'}</span>
			</button>
			{isOpenDesContent && (
				<p className="mt-6 text-gray-700 text-sm leading-relaxed">
					{product.description.content}
				</p>
			)}
		</div>
	);
};
