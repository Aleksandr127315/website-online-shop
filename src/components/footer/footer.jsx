import { Link } from 'react-router-dom';
import { FooterCategory } from './components';
import { FaTelegram, FaVk, FaEnvelope } from 'react-icons/fa';

const currentYear = new Date().getFullYear();

export const Footer = () => {
	return (
		<footer className="flex flex-col items-start text-xl py-5 gap-6 pl-10">
			<FooterCategory title="РАЗДЕЛЫ САЙТА">
				<Link to="/">Главаня</Link>
				<Link to="/informationStore">Информация о магазине</Link>
				<Link to="/sizeSelction">Подбор размера</Link>
				<Link to="/productCere">Уход за товаром</Link>
			</FooterCategory>
			<FooterCategory title="ИНФОРМАЦИЯ О МАГАЗИНЕ">
				<p>
					<span className="font-bold">АДРЕС:</span>
					{'  '}м.Чистые Пруды,город Москва, улица Большая Никитская,д.78{' '}
				</p>
				<p>
					<span className="font-bold">ТЕЛЕФОН ДЛЯ СВЯЗИ:</span>{' '}
					+7(999)-999-99-99
				</p>
				<p>
					<span className="font-bold">РЕЖИМ РАБОТЫ:</span> пн-сб c 9-19
				</p>
			</FooterCategory>
			<FooterCategory title="С НАМИ НА СВЯЗИ">
				Мы каждую неделю выкладываем новинки и новости о нашем продукте, будьте с
				нами на связи, чтобы не пропустить актуальное предложение.
				<div className="flex gap-3">
					<a href="https://vk.com/id862641625" target="_blank">
						<FaVk className="w-12 h-12" />
					</a>
					<a href="https://t.me/alexsandrmerz" target="_blank">
						<FaTelegram className="w-10 h-10" />
					</a>
					<a href="#" target="_blank">
						<FaEnvelope className="w-10 h-10" />
					</a>
				</div>
			</FooterCategory>
			<hr />
			<div className="w-full flex justify-center">
				© {currentYear} год. Все права защищены
			</div>
		</footer>
	);
};
