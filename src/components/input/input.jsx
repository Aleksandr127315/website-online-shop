import { forwardRef } from 'react';

export const Input = forwardRef(({ error, ...props }, ref) => {
	return (
		<>
			<input
				ref={ref}
				{...props}
				className="border border-gray-500 w-120 h-12 px-10 rounded-lg text-xl my-4 focus:outline-none"
			/>
			{error && <p className="text-pink-700 my-2">{error}</p>}
		</>
	);
});
