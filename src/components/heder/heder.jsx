import { HederIconText } from './components/icon-and-text';
import { images } from '@/assets/images';

export const Header = () => {
	return (
		<div className="text-center h-18 flex justify-between mt-4 items-center sticky top-0 z-50 bg-white">
			<HederIconText to="/" src={images.logo} alt="logo" label="happy elephant" />
			<div className="flex flex-col items-center">
				<img src={images.phone} alt="logo" className="h-10 my-1" />
				<div className="text-xs">+7(999)-999-99-99</div>
			</div>
			<HederIconText to="/backet" src={images.cart} alt="cart" label="корзина" />
			<HederIconText
				to="/authorization"
				src={images.auth}
				alt="auth"
				label="авторизация"
			/>
			<HederIconText
				to="/users"
				src={images.users}
				alt="users"
				label="пользователи"
			/>
			<HederIconText
				to="/favorites"
				src={images.favorites}
				alt="favorites"
				label="избранное"
			/>
			<HederIconText
				to="/product"
				src={images.products}
				alt="product"
				label="добавить товар"
			/>
		</div>
	);
};
