export const BlokForInFormationStore = ({ title, children }) => {
	return (
		<section>
			<h2 className="pb-6 text-2xl mt-6">{title}</h2>
			{children}
		</section>
	);
};
