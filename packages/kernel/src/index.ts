/**
 * Canonical length unit of the document. Every persisted coordinate is a whole
 * millimetre; display layers convert to metres or the project unit when needed.
 */
export const MM_PER_METRE = 1000;

export type Millimetres = number;

export const toMetres = (value: Millimetres): number => value / MM_PER_METRE;

export const fromMetres = (value: number): Millimetres => value * MM_PER_METRE;

export const clamp = (value: number, minimum: number, maximum: number): number =>
	Math.min(maximum, Math.max(minimum, value));

/** Stable, human-readable identity for a local document object. */
export const createId = (prefix: string, sequence: number): string => `${prefix}-${sequence}`;

/** A number is a whole millimetre at every command boundary. */
export const roundMm = (value: number): Millimetres => Math.round(value);
