import { Routes, Route } from 'react-router-dom';
import { Header, Footer, ProductPage } from './components';
import {
	ProductCere,
	InformationStore,
	SizeSelction,
	Authorization,
	Register,
	AddProduct,
	Backet,
	Main,
	Favorites,
	Users,
} from './pages';

export const App = () => {
	const Content = ({ children }) => {
		return <div className="flex-1 text-center mt-6">{children}</div>;
	};

	return (
		<div className="flex flex-col justify-between relative min-h-full mx-auto bg-white">
			<Header />
			<hr />
			<Content>
				<Routes>
					<Route path="/sizeSelction" element={<SizeSelction />} />
					<Route path="/productCere" element={<ProductCere />} />
					<Route path="/informationStore" element={<InformationStore />} />
					<Route path="/" element={<Main />} />
					<Route path="/backet" element={<Backet />} />
					<Route path="/authorization" element={<Authorization />} />
					<Route path="/register" element={<Register />} />
					<Route path="/users" element={<Users />} />
					<Route path="/favorites" element={<Favorites />} />
					<Route path="/product" element={<AddProduct />} />
					<Route path="/product/:id" element={<ProductPage />} />
					<Route
						path="/product/:id/edit"
						element={<div>Редактирование товара</div>}
					/>

					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<hr />
			<Footer />
		</div>
	);
};
