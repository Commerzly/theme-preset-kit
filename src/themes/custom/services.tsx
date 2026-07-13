// =============================================================================
// SERVICES PRESENTATION COMPONENT (Pure UI - Themeable)
//
// Trust strip (delivery / support / returns / secure). The storefront dispatches
// this per-theme and falls back to the DEFAULT theme's version when a theme
// doesn't ship it — a visible style clash — so every theme built from this kit
// must keep (and restyle) this file. Contract mirrors themes/default/services.
// =============================================================================

import React from "react";
import { getS3ImageUrl } from "../imports";

interface Service {
	id: number;
	title: string;
	description: string;
	icon: string;
	iconType: "icon" | "image";
}

interface ServicesProps {
	services: Service[];
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	settings: any;
	className?: string;
	containerType?: string;
}

// Inline SVGs for the canonical icon keys — self-contained (no icon packages).
const ICONS: Record<string, React.ReactElement> = {
	truck: (
		<svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
			<path d="M18 18.5a1.5 1.5 0 01-1.5-1.5 1.5 1.5 0 011.5-1.5 1.5 1.5 0 011.5 1.5 1.5 1.5 0 01-1.5 1.5m1.5-9l1.96 2.5H17V9.5m-11 9a1.5 1.5 0 01-1.5-1.5 1.5 1.5 0 011.5-1.5 1.5 1.5 0 011.5 1.5 1.5 1.5 0 01-1.5 1.5M20 8h-3V4H3c-1.11 0-2 .89-2 2v11h2a3 3 0 003 3 3 3 0 003-3h6a3 3 0 003 3 3 3 0 003-3h2v-5l-3-4z" />
		</svg>
	),
	headphones: (
		<svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
			<path d="M12 1a9 9 0 00-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 00-9-9z" />
		</svg>
	),
	refresh: (
		<svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
			<path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
		</svg>
	),
	shield: (
		<svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
			<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
		</svg>
	),
	default: (
		<svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
			<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
		</svg>
	),
};

const ServiceIcon = ({ icon, iconType }: { icon: string; iconType: string }) => {
	// Merchant-uploaded icons are shop-relative S3 keys — ALWAYS resolve them
	// (portability Law 4b); absolute URLs pass through untouched.
	if (iconType === "image" && icon) {
		return (
			// eslint-disable-next-line @next/next/no-img-element
			<img
				src={getS3ImageUrl(icon, "MEDIA")}
				alt="Service"
				className="w-12 h-12 object-contain"
			/>
		);
	}
	return <span className="text-[#d6006e]">{ICONS[icon] || ICONS.default}</span>;
};

const Services = ({ services, settings, className = "" }: ServicesProps) => {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const containerType = (settings as any)?.containerType || "container";
	const backgroundColor =
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(settings as any)?.backgroundColor || "#faf6f1";

	if (!services?.length) return null;

	return (
		<div
			className={`services-section border-y-2 border-[#191016] ${className}`}
			style={{ backgroundColor }}
		>
			<div className={containerType === "full" ? "" : "container mx-auto px-4"}>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-10 md:py-14">
					{services.map((service) => (
						<div
							key={service.id}
							className="flex flex-col items-center text-center group"
						>
							<div className="mb-4 transform transition-transform duration-300 group-hover:scale-110">
								<ServiceIcon icon={service.icon} iconType={service.iconType} />
							</div>
							<h3 className="text-[15px] font-extrabold uppercase tracking-[0.04em] text-[#191016] mb-1">
								{service.title}
							</h3>
							<p className="text-[13px] leading-[20px] text-[#6f6259]">
								{service.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Services;
