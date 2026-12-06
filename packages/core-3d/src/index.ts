import type { Millimetres } from '@utilize/kernel';

/** A scene coordinate in millimetres: x east, y up, z south. */
export interface Vec3 {
	readonly x: Millimetres;
	readonly y: Millimetres;
	readonly z: Millimetres;
}

export const vec3 = (x: Millimetres, y: Millimetres, z: Millimetres): Vec3 => ({ x, y, z });

export const distance3 = (a: Vec3, b: Vec3): number => Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);

export type Primitive3D =
	| { readonly kind: 'box'; readonly min: Vec3; readonly max: Vec3 }
	| { readonly kind: 'mesh'; readonly positions: ReadonlyArray<number> };
