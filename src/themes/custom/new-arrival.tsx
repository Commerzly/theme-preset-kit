// =============================================================================
// NEW ARRIVAL PRESENTATION COMPONENT (Pure UI - Themeable)
//
// Product row for the "new-arrival" widget. The storefront dispatches this
// per-theme and falls back to the DEFAULT theme's version when a theme doesn't
// ship it — a visible style clash — so every theme built from this kit must
// keep (and restyle) this file. Contract mirrors themes/default/new-arrival.
// =============================================================================

import {
	Link,
	ProductCardContainer,
	ProductItemV2,
	ProductRowSkeleton,
	WidgetSettings,
} from "../imports";

interface NewArrivalProps {
	products: ProductItemV2[];
	loading?: boolean;
	error?: unknown;
	settings: WidgetSettings;
	className?: string;
	title?: string;
	link?: { url?: string; hyperLinkText?: string } | null;
}

const NewArrival = ({
	products,
	loading,
	settings,
	className = "",
	title = "New Arrivals",
	link,
}: NewArrivalProps) => {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const s = settings as any;
	const containerType = s?.containerType || "container";
	const wrapper = containerType === "full" ? "px-4" : "container mx-auto px-4";
	const cols = Number(s?.col) || 4;
	const gap = Number(s?.gap) || 16;

	if (loading && (!products || products.length === 0)) {
		return (
			<div className={`new-arrival-section py-8 ${className}`}>
				<div className={wrapper}>
					<ProductRowSkeleton />
				</div>
			</div>
		);
	}

	if (!products?.length) return null;

	return (
		<div className={`new-arrival-section py-8 ${className}`}>
			<div className={wrapper}>
				{title ? (
					<div className="flex items-end justify-between mb-6">
						<h2 className="text-[24px] md:text-[28px] font-extrabold uppercase tracking-[0.02em] text-[#191016]">
							{title}
						</h2>
						{link?.url ? (
							<Link
								href={link.url}
								className="text-[12px] font-bold uppercase tracking-[0.08em] text-white bg-[#d6006e] rounded-full px-5 py-2 hover:bg-[#b8005f] transition-colors"
							>
								{link.hyperLinkText || "View All"}
							</Link>
						) : null}
					</div>
				) : null}
				<div
					className={`grid grid-cols-2 md:grid-cols-3 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
					style={{ gap }}
				>
					{products.map((product, i) => (
						<ProductCardContainer
							key={i}
							version="v2"
							productV2={product}
							type="lg"
							settings={settings}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default NewArrival;
