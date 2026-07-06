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
		<div className="flex justify-between items-end gap-4 mb-6">
			<div>
				{title && (
					<h2 className="font-display text-3xl md:text-4xl tracking-tight text-ink mb-2">
						{title}
					</h2>
				)}
				{subtitle && <p className="text-[#6f6259]">{subtitle}</p>}
			</div>
			{showViewAll && onViewAllClick && (
				<button
					onClick={onViewAllClick}
					className="shrink-0 text-sm font-bold text-magenta border-b-2 border-magenta transition-colors">
					View all →
				</button>
			)}
		</div>
	);
};

export default SectionHeader;
