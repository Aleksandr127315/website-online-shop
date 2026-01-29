export const Button = ({
	children,
	onClick,
	type = 'button',
	variant = 'default',
	className = '',
	disabled = false,
}) => {
	const base = 'h-12 w-50 rounded-lg text-lg transition h-full';

	const variants = {
		default: 'bg-gray-800 text-white hover:bg-gray-700 cursor-pointer',
		secondary: 'border border-gray-300 bg-gray-200 hover:bg-gray-400 cursor-pointer',
	};
	const disabledStyles = 'bg-gray-300 text-gray-500 cursor-not-allowed';

	return (
		<button
			type={type}
			onClick={onClick}
			className={`
				${base}
				${disabled ? disabledStyles : variants[variant]}
				${className}
			`}
			disabled={disabled}
		>
			{children}
		</button>
	);
};
