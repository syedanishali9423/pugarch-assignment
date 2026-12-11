export interface Facility { id: number; name: string; location: string; hygieneScore: number; }
export interface Inspection { id?: number; facilityId: number; score: number; notes: string; inspectedOn: string; }
