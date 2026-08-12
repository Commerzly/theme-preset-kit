// =============================================================================
// SHARED PRODUCT ZOOM CHROME-FREE PARTS
//
// The two DOM pieces of the hover lens, so the geometry lives in one place and
// each theme only supplies its own chrome through `className`/`style`:
//
//   <ProductZoomLens/>  — the rectangle drawn over the gallery image marking
//                         the region currently magnified. Without it the pane
//                         has no affordance: the shopper cannot tell what they
//                         are looking at or how much is left to explore.
//   <ProductZoomPane/>  — the magnified view. Renders a plane of W·Z x H·Z and
//                         slides it under the pane's clip, which is a true lens
//                         mapping (see useImageZoom for why transform-origin is
//                         not), and requests a source sized for that plane so
//                         the magnification actually resolves new detail.
//
// Both are driven purely by CSS custom properties written from a rAF loop, so
// panning never re-renders React.
//
// Kit note: this is the standalone mirror of app-03's
// `src/components/product/product-zoom.tsx`. The kit's local <Image> is a plain
// <img>, so `sizes`/`quality` are inert here — they are kept because the theme
// is compiled INTO app-03, where the same JSX resolves to next/image and those
// props are what make the magnified source resolve real detail.
// =============================================================================

"use client";

import React from "react";
import Image from "../Image";
import type { ProductZoomApi } from "../../hooks/useImageZoom";

export function ProductZoomPane({
	zoom,
	src,
	alt,
	className,
	style,
}: {
	zoom: ProductZoomApi;
	src: string;
	alt: string;
	className?: string;
	style?: React.CSSProperties;
}) {
	if (!zoom.active) return null;

	return (
		<div ref={zoom.registerPane} className={className} style={style}>
			<div
				style={{
					position: "absolute",
					left: 0,
					top: 0,
					width: "var(--pz-w, 100%)",
					height: "var(--pz-h, 100%)",
					transform:
						"translate3d(var(--pz-x, 0px), var(--pz-y, 0px), 0)",
					willChange: "transform",
				}}
			>
				<Image
					src={src}
					alt={alt}
					fill
					// `sizes` is the magnified plane, not the pane: that is what
					// makes Next fetch a source big enough to be worth zooming
					// into. Quality is raised for the same reason.
					sizes={zoom.planeWidth ? `${zoom.planeWidth}px` : "100vw"}
					quality={90}
					className="object-cover"
					draggable={false}
				/>
			</div>
		</div>
	);
}

export function ProductZoomLens({
	zoom,
	className,
	style,
}: {
	zoom: ProductZoomApi;
	className?: string;
	style?: React.CSSProperties;
}) {
	if (!zoom.active) return null;

	return (
		<div
			ref={zoom.registerLens}
			aria-hidden="true"
			// Neutral by design: a translucent wash with a light rim and a dark
			// hairline reads on any theme's photography without importing that
			// theme's palette.
			className={
				className ??
				"pointer-events-none bg-white/20 shadow-[0_0_0_1px_rgba(0,0,0,0.35),inset_0_0_0_1px_rgba(255,255,255,0.9)]"
			}
			style={{
				position: "absolute",
				left: 0,
				top: 0,
				width: "var(--pz-lens-w, 0px)",
				height: "var(--pz-lens-h, 0px)",
				transform:
					"translate3d(var(--pz-lens-x, 0px), var(--pz-lens-y, 0px), 0)",
				willChange: "transform",
				pointerEvents: "none",
				...style,
			}}
		/>
	);
}
