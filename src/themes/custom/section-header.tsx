// Section Header Component
const SectionHeader = ({
	title,
	subtitle,
	showViewAll,
	onViewAllClick,
}: {
	title?: string;
	subtitle?: string;
	showViewAll?: boolean;
	onViewAllClick?: () => void;
}) => {
	if (!title && !subtitle) return null;

	return (
		<div className="flex justify-between items-center mb-6">
			<div>
				{title && (
					<h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
						{title}
					</h2>
				)}
				{subtitle && <p className="text-gray-600">{subtitle}</p>}
			</div>
			{showViewAll && onViewAllClick && (
				<button
					onClick={onViewAllClick}
					className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
					View All
				</button>
			)}
		</div>
	);
};

export default SectionHeader;
