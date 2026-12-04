export type ResourceKind = "desk" | "room";

export type Resource = {
	id: number;
	name: string;
	kind: ResourceKind;
	capacity: number;
	location: string | null;
};
