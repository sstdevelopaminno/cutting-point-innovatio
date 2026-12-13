export type ServiceState="operational"|"degraded"|"partial"|"outage"|"maintenance"|"unknown";
export type StatusDay={day:string;state:ServiceState};
export type ServiceReport={id:string;state:ServiceState;days:StatusDay[];incidents:{title:string;detail:string;updatedAt:string|null}[]};
export function publicIncidents(raw:unknown):{title:string;detail:string;updatedAt:string|null}[];
export function normalizeIndicator(indicator:string):ServiceState;
export function normalizeReport(raw:unknown,now?:number):ServiceState;
export function summarize(states:ServiceState[]):ServiceState;
export function dailyHistory(current:ServiceState,now?:number):StatusDay[];
export function loadPublicStatus(request?:typeof fetch,now?:number):Promise<{checkedAt:string;state:ServiceState;services:ServiceReport[]}>;
