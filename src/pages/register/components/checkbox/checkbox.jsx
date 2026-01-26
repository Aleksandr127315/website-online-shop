export const ConsentCheckbox = ({ checked, setChecked }) => {
	return (
		<label className="flex flex-center gap-3 my-8">
			<input
				type="checkbox"
				checked={checked}
				onChange={(e) => setChecked(e.target.checked)}
				className="w-6 h-6 accent-gray-800"
			/>
			<span className="text-lg">
				Я даю согласие на обработку персональных данных
			</span>
		</label>
	);
};
