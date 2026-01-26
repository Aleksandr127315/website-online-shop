import { Input, Button } from '../../components';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { authFormSchema } from './components';

export const Authorization = () => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			email: '',
			password: '',
		},
		resolver: yupResolver(authFormSchema),
	});
	const onSubmit = (data) => {
		console.log('данные о авторизации', data);
		//TODO replace console.log with API request
		reset();
	};
	const formError = errors?.email?.message || errors?.password?.message;

	return (
		<div className="my-30">
			<h1 className="text-4xl">Авторизация</h1>
			<form
				className="flex flex-col items-center"
				onSubmit={handleSubmit(onSubmit)}
			>
				<label className="mt-8 text-2xl font-bold">Email</label>
				<Input
					type="email"
					placeholder="Введите Email..."
					{...register('email')}
					error={errors?.email?.message}
				/>
				<label className="mt-2 text-2xl font-bold">Пароль</label>
				<Input
					type="password"
					placeholder="Введите пароль..."
					{...register('password')}
					error={errors?.password?.message}
				/>
				<div className="flex items-center pt-6 gap-2">
					<Button disabled={!!formError} type="submit">
						Войти
					</Button>
					<Button variant="secondary">Забыли пароль?</Button>
				</div>
				<Link to="/register" className="mt-6 text-xl hover:text-gray-400">
					Зарегистрироваться
				</Link>
			</form>
		</div>
	);
};
