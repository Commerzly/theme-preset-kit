// =============================================================================
// PRODUCT IMAGE HOVER-ZOOM ENGINE (shared by every theme)
//
// The zoom lens used to be re-implemented as raw markup in each theme: a pane
// holding the SAME <Image> as the gallery, upscaled with `scale-150` and
// steered by `transform-origin: x% y%`. Three things were wrong with that and
// all three are structural, so they are fixed once here instead of 7 times:
//
//  1. `transform-origin` is NOT a lens. Scaling about the cursor keeps the
//     cursor point fixed *inside the source box*, not centred in the pane, so
//     the region shown drifts away from the pointer as it leaves the middle and
//     the pane runs out of image near the edges. The correct mapping is a
//     translate: blow the image up to (W·Z x H·Z) and slide it so the cursor
//     point lands in the middle of the pane, clamped to the magnified plane.
//  2. Every mousemove called setState, re-rendering the whole product tree at
//     pointer rate. Here the pointer only writes to a ref; a single rAF loop
//     eases toward it and writes CSS custom properties straight to the DOM, so
//     panning costs no React render at all.
//  3. The pane reused the gallery's own <Image>, i.e. an already-downscaled
//     source, so "zoom" revealed nothing. The pane component asks Next for a
//     source sized for the magnified plane instead (see product-zoom.tsx).
//
// Kit note: this is the standalone mirror of app-03's `src/hooks/useImageZoom.ts`.
// Keep the two in sync — a theme built from this kit is compiled INTO app-03 and
// consumes app-03's copy through the theme barrel.
//
// The hook owns behaviour only. Every pixel of chrome (border, radius, shadow,
// where the pane sits) stays in the theme, because that is theme identity.
// =============================================================================

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** Magnification. 1.5x was an upscale of a downscale; 2.5x is a real zoom. */
export const DEFAULT_ZOOM_FACTOR = 2.5;

// Per-frame easing toward the pointer. High enough to feel attached to the
// cursor, low enough to swallow the 1-2px jitter of a real mouse.
const EASE = 0.3;
// Below this (in normalised units) the motion is invisible — snap and idle the
// rAF loop so a still pointer costs nothing.
const SETTLE = 0.0008;

const clamp = (v: number, min: number, max: number) =>
	v < min ? min : v > max ? max : v;

export interface ProductZoomApi {
	/** Merchant `zoomEffect` resolved: when false nothing ever activates. */
	enabled: boolean;
	/** True while a fine pointer is over the image on a large viewport. */
	active: boolean;
	/** Magnification the pane renders at. */
	factor: number;
	/** Height of the gallery well; themes size the pane to match. */
	containerHeight: number;
	/** Last committed pointer position, in percent. Compat only — the live
	 *  position is driven through CSS variables, never through React state. */
	hoverPos: { x: number; y: number };
	containerRef: React.RefObject<HTMLDivElement>;
	/** Ref callbacks the shared pane/lens components attach themselves with. */
	registerPane: (node: HTMLElement | null) => void;
	registerLens: (node: HTMLElement | null) => void;
	/** Pixel width of the magnified plane — used for the pane's `sizes`. */
	planeWidth: number;
	onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
	onMouseEnter: (e?: React.MouseEvent<HTMLDivElement>) => void;
	onMouseLeave: () => void;
}

export function useImageZoom(options?: {
	enabled?: boolean;
	factor?: number;
}): ProductZoomApi {
	const enabled = options?.enabled !== false;
	const factor = options?.factor ?? DEFAULT_ZOOM_FACTOR;

	// Themes attach this to the gallery well with `ref={containerRef}`, but the
	// theme component itself is `dynamic()`-imported: it mounts *after* this
	// hook's effects have run, so a plain RefObject is still null when we would
	// normally start measuring. (The old code hid that behind a "measure again
	// in 1000ms" timer.) A ref object with a setter tells us the exact moment
	// React attaches the node — React assigns `.current` either way.
	const nodeRef = useRef<HTMLDivElement | null>(null);
	const [containerNode, setContainerNode] = useState<HTMLDivElement | null>(
		null
	);
	const containerRef = useMemo(
		() =>
			({
				get current() {
					return nodeRef.current;
				},
				set current(node: HTMLDivElement | null) {
					nodeRef.current = node;
					setContainerNode(node);
				},
			} as React.RefObject<HTMLDivElement>),
		[]
	);
	const paneRef = useRef<HTMLElement | null>(null);
	const lensRef = useRef<HTMLElement | null>(null);

	const [containerHeight, setContainerHeight] = useState(0);
	const [active, setActive] = useState(false);
	const [hoverPos, setHoverPos] = useState({ x: 50, y: 50 });
	const [planeWidth, setPlaneWidth] = useState(0);

	// Everything the animation touches lives in refs: writing it must not
	// re-render, that is the whole point.
	const geom = useRef({ w: 0, h: 0, pw: 0, ph: 0 });
	const motion = useRef({ tx: 0.5, ty: 0.5, cx: 0.5, cy: 0.5, raf: 0 });

	const measure = useCallback(() => {
		const container = nodeRef.current;
		if (container) {
			geom.current.w = container.clientWidth;
			geom.current.h = container.clientHeight;
		}
		const pane = paneRef.current;
		if (pane) {
			geom.current.pw = pane.clientWidth;
			geom.current.ph = pane.clientHeight;
		}
	}, []);

	const paint = useCallback(() => {
		const { w, h, pw, ph } = geom.current;
		if (!w || !h) return;

		// The magnified plane: the same image, same crop, `factor` times bigger.
		// Because it keeps the well's aspect ratio, an `object-cover` fill of it
		// crops identically to the main image — so container coordinates map to
		// plane coordinates by a plain multiply, with no edge skew.
		const planeW = w * factor;
		const planeH = h * factor;
		const { cx, cy } = motion.current;

		const pane = paneRef.current;
		if (pane && pw && ph) {
			// Put the cursor point at the centre of the pane, then clamp so the
			// pane never shows past the edge of the image.
			const offX = clamp(cx * planeW - pw / 2, 0, Math.max(0, planeW - pw));
			const offY = clamp(cy * planeH - ph / 2, 0, Math.max(0, planeH - ph));
			pane.style.setProperty("--pz-w", `${planeW}px`);
			pane.style.setProperty("--pz-h", `${planeH}px`);
			pane.style.setProperty("--pz-x", `${-offX}px`);
			pane.style.setProperty("--pz-y", `${-offY}px`);

			// The lens is the pane's viewport projected back onto the image, so
			// it is exact by construction — including the clamp at the edges,
			// which is what makes edge behaviour readable instead of confusing.
			const lens = lensRef.current;
			if (lens) {
				lens.style.setProperty("--pz-lens-w", `${Math.min(w, pw / factor)}px`);
				lens.style.setProperty("--pz-lens-h", `${Math.min(h, ph / factor)}px`);
				lens.style.setProperty("--pz-lens-x", `${offX / factor}px`);
				lens.style.setProperty("--pz-lens-y", `${offY / factor}px`);
			}
		}
	}, [factor]);

	const frame = useCallback(() => {
		const m = motion.current;
		m.raf = 0;
		const dx = m.tx - m.cx;
		const dy = m.ty - m.cy;
		if (Math.abs(dx) < SETTLE && Math.abs(dy) < SETTLE) {
			m.cx = m.tx;
			m.cy = m.ty;
			paint();
			return;
		}
		m.cx += dx * EASE;
		m.cy += dy * EASE;
		paint();
		m.raf = requestAnimationFrame(frame);
	}, [paint]);

	const schedule = useCallback(() => {
		if (!motion.current.raf) {
			motion.current.raf = requestAnimationFrame(frame);
		}
	}, [frame]);

	/** Hover zoom is a fine-pointer, wide-viewport affordance; the panes are
	 *  `hidden lg:block` in every theme, so opening it on a tap is dead UI. */
	const canHoverZoom = () =>
		typeof window !== "undefined" &&
		window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
		window.matchMedia("(min-width: 1024px)").matches;

	const track = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		geom.current.w = rect.width;
		geom.current.h = rect.height;
		motion.current.tx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
		motion.current.ty = clamp((e.clientY - rect.top) / rect.height, 0, 1);
	}, []);

	const onMouseMove = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => {
			if (!enabled) return;
			track(e);
			schedule();
		},
		[enabled, schedule, track]
	);

	const onMouseEnter = useCallback(
		(e?: React.MouseEvent<HTMLDivElement>) => {
			if (!enabled || !canHoverZoom()) return;
			if (e) {
				track(e);
				// Seed the eased position from the entry point so the pane opens
				// showing what is under the cursor rather than sliding in from
				// wherever the previous hover ended.
				motion.current.cx = motion.current.tx;
				motion.current.cy = motion.current.ty;
				setHoverPos({
					x: motion.current.tx * 100,
					y: motion.current.ty * 100,
				});
			}
			setActive(true);
		},
		[enabled, track]
	);

	const onMouseLeave = useCallback(() => {
		setActive(false);
		if (motion.current.raf) {
			cancelAnimationFrame(motion.current.raf);
			motion.current.raf = 0;
		}
	}, []);

	const registerPane = useCallback(
		(node: HTMLElement | null) => {
			paneRef.current = node;
			if (!node) return;
			measure();
			// Snap on open: the pane mounts a render after mouseenter, so there is
			// nothing to ease from yet.
			motion.current.cx = motion.current.tx;
			motion.current.cy = motion.current.ty;
			paint();
			setPlaneWidth(Math.round(geom.current.w * factor));
		},
		[factor, measure, paint]
	);

	const registerLens = useCallback(
		(node: HTMLElement | null) => {
			lensRef.current = node;
			if (node) paint();
		},
		[paint]
	);

	// Track the well's box. ResizeObserver replaces the old "measure now, then
	// again after 1000ms and hope" heuristic — that missed late image loads and
	// any layout shift that was not a window resize.
	useEffect(() => {
		const container = containerNode;
		if (!container) return;
		const sync = () => {
			setContainerHeight(container.clientHeight);
			measure();
			setPlaneWidth(Math.round(container.clientWidth * factor));
			paint();
		};
		sync();
		const observer = new ResizeObserver(sync);
		observer.observe(container);
		return () => observer.disconnect();
	}, [containerNode, factor, measure, paint]);

	useEffect(
		() => () => {
			if (motion.current.raf) cancelAnimationFrame(motion.current.raf);
		},
		[]
	);

	return useMemo(
		() => ({
			enabled,
			active: enabled && active,
			factor,
			containerHeight,
			hoverPos,
			containerRef,
			registerPane,
			registerLens,
			planeWidth,
			onMouseMove,
			onMouseEnter,
			onMouseLeave,
		}),
		[
			enabled,
			active,
			factor,
			containerHeight,
			hoverPos,
			registerPane,
			registerLens,
			planeWidth,
			onMouseMove,
			onMouseEnter,
			onMouseLeave,
		]
	);
}
