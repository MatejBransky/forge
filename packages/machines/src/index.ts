/**
 * The runtime boundary for behavioural machines. The first real wall-tool
 * machine and the XState/Effect adapter land in the next slice; the package
 * exists now so module manifests and CI have a stable import target.
 */
export const MACHINE_RUNTIME = 'xstate-v6-effect' as const;

export interface MachineDescriptor {
	readonly id: string;
	readonly source: string;
	readonly statelyUrl?: string;
}
