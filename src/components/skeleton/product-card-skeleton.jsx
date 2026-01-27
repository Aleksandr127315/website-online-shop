export const ProductCardSkeleton = () => {
	return (
		<li className="flex flex-col items-center border rounded-2xl p-4 w-80 animate-pulse ">
			{/* image */}
			<div className="w-full h-56 bg-gray-200 rounded-xl" />
			{/* title */}
			<div className="mt-4 h-5 w-2/3 bg-gray-200 rounded" />
			{/* price */}
			<div className="mt-2 h-6 w-1/2 bg-gray-200 rounded" />
			{/* floor */}
			<div className="mt-3 h-3 w-1/5 bg-gray-200 rounded" />
		</li>
	);
};
