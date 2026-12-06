import type { Millimetres } from '@utilize/kernel';

/** A plan coordinate in millimetres: x east, y south. */
export interface Vec2 {
	readonly x: Millimetres;
	readonly y: Millimetres;
}

export const vec2 = (x: Millimetres, y: Millimetres): Vec2 => ({ x, y });

export const distance2 = (a: Vec2, b: Vec2): number => Math.hypot(b.x - a.x, b.y - a.y);

export const midpoint2 = (a: Vec2, b: Vec2): Vec2 => vec2((a.x + b.x) / 2, (a.y + b.y) / 2);

export type Primitive2D =
	| { readonly kind: 'point'; readonly point: Vec2 }
	| { readonly kind: 'line'; readonly a: Vec2; readonly b: Vec2 }
	| { readonly kind: 'polyline'; readonly points: ReadonlyArray<Vec2> }
	| { readonly kind: 'rectangle'; readonly a: Vec2; readonly b: Vec2 };
