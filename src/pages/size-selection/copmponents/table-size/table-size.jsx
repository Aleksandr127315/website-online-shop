export const TableSize = ({ sizes }) => {
	return (
		<div className="overflow-x-auto">
			<h1 className="text-3xl mb-7">
				Таблица универсальных размеров от Happy Elephant
			</h1>
			<table className="w-full border border-gray-200 rounded-lg overflow-hidden">
				<thead className="bg-gray-100">
					<tr>
						<th>Размер</th>
						<th>Талия (см)</th>
						<th>Бёдра (см)</th>
						<th>Длина по внутреннему шву (см)</th>
					</tr>
				</thead>
				<tbody>
					{sizes.map((s) => (
						<tr
							key={s.size}
							className="border-t border-gray-200 even:bg-gray-50 hover:bg-gray-100 transition"
						>
							<td className="px-4 py-3">{s.size}</td>
							<td className="px-4 py-3">{s.waist}</td>
							<td className="px-4 py-3">{s.hips}</td>
							<td className="px-4 py-3">{s.length}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
