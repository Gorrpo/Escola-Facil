import { type AgeGroupId } from "./age-groups";

const KEY = "escolaFacil_ageGroup";

export function getStoredAgeGroup(): AgeGroupId {
  if (typeof window === "undefined") return "7-9";
  return (localStorage.getItem(KEY) as AgeGroupId) ?? "7-9";
}

export function storeAgeGroup(id: AgeGroupId): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, id);
}
