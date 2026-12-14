import { getLocalityReferenceNameFromId } from "./locality-reference";

/**
 * Secteurs de l'OIN (Opération d'Intérêt National) de Guyane.
 * Chaque secteur est rattaché à une commune du référentiel Localités via `localityId`.
 * Un même périmètre à cheval sur deux communes (ex. Savane Marivat) apparaît une fois par commune.
 */
export interface OinReference {
  id: number;
  nom: string;
  /** Variantes d'écriture susceptibles d'apparaître dans le titre ou l'objet d'un marché */
  variantes: string[];
  commune: string;
  /** id de la commune dans le référentiel Localités */
  localityId: number;
}

export const oinReferences: OinReference[] = [
  { id: 1, nom: "Palika", variantes: ["Palika", "ZAC Palika"], commune: "Cayenne", localityId: 4 },
  { id: 2, nom: "Tigre - Maringouins", variantes: ["Tigre", "Maringouins", "Tigre Maringouins"], commune: "Cayenne", localityId: 4 },
  { id: 3, nom: "Lindor - Beauregard", variantes: ["Lindor", "Beauregard", "Lindor Beauregard"], commune: "Rémire-Montjoly", localityId: 16 },
  { id: 4, nom: "Port du Larivot", variantes: ["Port du Larivot", "Larivot"], commune: "Matoury", localityId: 11 },
  { id: 5, nom: "Cogneau - Larivot", variantes: ["Cogneau Larivot", "Cogneau-Larivot"], commune: "Matoury", localityId: 11 },
  { id: 6, nom: "Balata Est", variantes: ["Balata Est", "Balata"], commune: "Matoury", localityId: 11 },
  { id: 7, nom: "Cogneau - La Mirande", variantes: ["Cogneau La Mirande", "La Mirande", "Mirande"], commune: "Matoury", localityId: 11 },
  { id: 8, nom: "Sud Bourg Matoury", variantes: ["Sud Bourg Matoury", "Sud Bourg de Matoury"], commune: "Matoury", localityId: 11 },
  { id: 9, nom: "La Levée", variantes: ["La Levée", "Levée"], commune: "Matoury", localityId: 11 },
  { id: 10, nom: "Rochambeau", variantes: ["Rochambeau"], commune: "Matoury", localityId: 11 },
  { id: 11, nom: "Howe", variantes: ["Howe"], commune: "Roura", localityId: 17 },
  { id: 12, nom: "Les Savanes", variantes: ["Les Savanes"], commune: "Montsinéry-Tonnegrande", localityId: 12 },
  { id: 13, nom: "Savane Marivat", variantes: ["Savane Marivat", "Marivat"], commune: "Montsinéry-Tonnegrande", localityId: 12 },
  { id: 14, nom: "Savane Marivat", variantes: ["Savane Marivat", "Marivat"], commune: "Macouria", localityId: 8 },
  { id: 15, nom: "Porte de Soula - Sablance", variantes: ["Porte de Soula", "Soula", "Sablance"], commune: "Macouria", localityId: 8 },
  { id: 16, nom: "Maillard - Elysée - Parépou", variantes: ["Maillard", "Elysée", "Parépou", "Parepou"], commune: "Macouria", localityId: 8 },
  { id: 17, nom: "Sud Bourg Macouria", variantes: ["Sud Bourg Macouria", "Sud Bourg de Macouria"], commune: "Macouria", localityId: 8 },
  { id: 18, nom: "Les Roches Gravées (ZAC II)", variantes: ["Roches Gravées", "ZAC des Roches Gravées", "ZAC II"], commune: "Kourou", localityId: 7 },
  { id: 19, nom: "Dégrad Canard", variantes: ["Dégrad Canard", "Degrad Canard"], commune: "Mana", localityId: 9 },
  { id: 20, nom: "Javouhey", variantes: ["Javouhey"], commune: "Mana", localityId: 9 },
  { id: 21, nom: "Charvein", variantes: ["Charvein"], commune: "Mana", localityId: 9 },
  { id: 22, nom: "Margot", variantes: ["Margot"], commune: "Saint-Laurent-du-Maroni", localityId: 20 },
  { id: 23, nom: "Malgaches Paradis", variantes: ["Malgaches Paradis", "Malgaches", "Paradis"], commune: "Saint-Laurent-du-Maroni", localityId: 20 },
  { id: 24, nom: "Vampires", variantes: ["Vampires", "Vampire"], commune: "Saint-Laurent-du-Maroni", localityId: 20 },
];

export function getOinReferenceText(): string {
  return JSON.stringify(oinReferences.map(({ id, nom, variantes, commune }) => ({ id, nom, variantes, commune })));
}

export function getOinReferenceFromId(oinId: number | null | undefined): OinReference | null {
  return oinId != null ? oinReferences.find(o => o.id === oinId) ?? null : null;
}

/** Retourne l'id Localités de la commune de l'OIN, ou null si l'OIN est inconnue ou sa commune absente du référentiel. */
export function getLocalityIdFromOinId(oinId: number | null | undefined): number | null {
  const oin = getOinReferenceFromId(oinId);
  return oin && getLocalityReferenceNameFromId(oin.localityId) ? oin.localityId : null;
}
