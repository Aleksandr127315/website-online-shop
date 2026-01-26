export const InfoBlokOnCare = ({ children, title }) => {
	return (
		<section className="mx-10 border border-gray-500 rounded-lg p-6 bg-white mb-10">
			<h2 className="text-3xl pb-5">{title}</h2>
			<hr />
			{children}
		</section>
	);
};
