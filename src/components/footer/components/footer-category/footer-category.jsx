export const FooterCategory = ({ title, children }) => {
	return (
		<div>
			<h1 className="text-2xl mb-5">{title}:</h1>
			<div className="flex flex-col gap-2 [&_a]:transition-colors [&_a]:hover:text-gray-400 [&_a]:cursor-pointer mr-70">
				{children}
			</div>
		</div>
	);
};
