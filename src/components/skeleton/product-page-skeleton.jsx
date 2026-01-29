export const ProductPageSkeleton = () => {
	return (
		<div className="max-w-[1400px] mx-auto px-4 py-10 animate-pulse">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-10">
				<div className="w-full aspect-square bg-gray-200 rounded-2xl" />

				<div className="space-y-4 flex flex-col items-center">
					<div className="h-8 w-3/4 bg-gray-200 rounded" />
					<div className="h-6 w-1/4 bg-gray-200 rounded" />
					<div className="h-3 w-1/6 bg-gray-200 rounded" />
					<hr />
					<div className="h-4 w-1/5 bg-gray-200 rounded" />
					<div className="h-4 w-1/3 bg-gray-200 rounded" />
					<div className="h-4 w-1/3 bg-gray-200 rounded" />

					<div className="flex flex-col items-center">
						<div className="h-4 w-20 bg-gray-200 rounded mb-3" />
						<div className="flex gap-3">
							{Array.from({ length: 4 }).map((_, i) => (
								<div
									key={i}
									className="w-12 h-12 bg-gray-200 rounded-xl"
								/>
							))}
						</div>
					</div>

					<div className="flex gap-4">
						<div className="h-12 w-40 bg-gray-200 rounded-xl" />
						<div className="h-12 w-12 bg-gray-200 rounded-full" />
					</div>
					<div className="h-8 w-19/20 bg-gray-200 rounded" />
				</div>
			</div>
		</div>
	);
};
