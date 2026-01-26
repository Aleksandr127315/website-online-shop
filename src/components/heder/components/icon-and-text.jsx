import { Link } from 'react-router-dom';

export const HederIconText = ({ to, src, alt, label }) => {
	return (
		<Link to={to} className="flex flex-col items-center mx-2">
			<img src={src} alt={alt} className="h-10" />
			{label && <span className="text-xs mt-1">{label}</span>}
		</Link>
	);
};
