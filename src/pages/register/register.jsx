import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { Input, Button } from '../../components';
import { ConsentCheckbox, regFormSchema, fields } from './components';

export const Register = () => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			email: '',
			password: '',
			passcheck: '',
			userName: '',
		},
		resolver: yupResolver(regFormSchema),
	});

	const [checked, setChecked] = useState(false);
	const onSubmit = (data) => {
		if (!checked) return;
		console.log('данные о ргистрации', data);
		//TODO replace console.log with API request
		reset();
	};
	const formError =
		errors?.email?.message ||
		errors?.password?.message ||
		errors?.passcheck?.message ||
		errors?.userName?.message;
	return (
		<div className="my-30">
			<h1 className="text-4xl">Регистрация</h1>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col items-center"
			>
				{fields.map(({ name, label, ...other }) => (
					<div key={name} className="flex flex-col items-center">
						<label className="mt-2 text-2xl font-bold">{label}</label>
						<Input
							{...other}
							{...register(name)}
							error={errors?.[name]?.message}
						/>
					</div>
				))}
				<ConsentCheckbox checked={checked} setChecked={setChecked} />
				<div className="flex items-center pt-6 gap-2">
					<Button type="submit" disabled={!checked || !!formError}>
						Зарегистрироваться
					</Button>
				</div>
			</form>
		</div>
	);
};
