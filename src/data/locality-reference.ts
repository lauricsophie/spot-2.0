export interface LocalityReference {
  id: number;
  nom: string;
  nom_boamp: string[];
  communaute?: string;
  /** Collèges et lycées situés dans la commune : quand un marché concerne l'un d'eux, sa commune prime sur la localisation du BOAMP */
  etablissements?: Etablissement[];
}

export interface Etablissement {
  nom: string;
  type: "Collège" | "Lycée";
}

export const localityReferences: LocalityReference[] = [
  {
    id: 1,
    nom: "Apatou",
    nom_boamp: ["APATOU"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
    etablissements: [
      { nom: "Ma Aiye", type: "Collège" },
    ],
  },
  {
    id: 2,
    nom: "Awala-Yalimapo",
    nom_boamp: ["Awala-Yalimapo"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
  },
  {
    id: 3,
    nom: "Camopi",
    nom_boamp: ["Camopi"],
    communaute: "Communauté de Communes de l'Est guyanais",
    etablissements: [
      { nom: "Annexe Paul Suitman", type: "Collège" },
    ],
  },
  {
    id: 4,
    nom: "Cayenne",
    nom_boamp: ["CAYENNE", "Cayenne cedex", "CAYENNE DEDEX"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
    etablissements: [
      { nom: "Anne-Marie Javouhey", type: "Collège" },
      { nom: "Auxence Contout", type: "Collège" },
      { nom: "Eugene Nonnon", type: "Collège" },
      { nom: "Externat Saint Joseph", type: "Collège" },
      { nom: "Gerard Holder", type: "Collège" },
      { nom: "Justin Catayee", type: "Collège" },
      { nom: "Paul Kapel", type: "Collège" },
      { nom: "Anne Marie Javouhey", type: "Lycée" },
      { nom: "Jean Marie Michotte", type: "Lycée" },
      { nom: "Externat Saint Joseph", type: "Lycée" },
      { nom: "Felix Eboue", type: "Lycée" },
      { nom: "Leon-Gontran Damas", type: "Lycée" },
      { nom: "Max Josephine", type: "Lycée" },
      { nom: "Melkior Garre", type: "Lycée" },
    ],
  },
  {
    id: 5,
    nom: "Grand-Santi",
    nom_boamp: ["Grand-Santi"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
    etablissements: [
      { nom: "Achmat Kartadinama", type: "Collège" },
    ],
  },
  {
    id: 6,
    nom: "Iracoubo",
    nom_boamp: ["Iracoubo"],
    communaute: "Communauté de Communes des Savanes",
    etablissements: [
      { nom: "Ferdinand Madeleine", type: "Collège" },
    ],
  },
  {
    id: 7,
    nom: "Kourou",
    nom_boamp: ["KOUROU", "Kourou cedex", "97310 kourou", "97310 Kourou, Guyane française"],
    communaute: "Communauté de Communes des Savanes",
    etablissements: [
      { nom: "Henri Agarande", type: "Collège" },
      { nom: "Joseph Ho-Ten-You", type: "Collège" },
      { nom: "Omeba Tobo", type: "Collège" },
      { nom: "Victor Schoelcher", type: "Collège" },
      { nom: "Elie Castor", type: "Lycée" },
      { nom: "Gaston Monnerville", type: "Lycée" },
    ],
  },
  {
    id: 8,
    nom: "Macouria",
    nom_boamp: ["Macouria - GUYANE", "Macouria"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
    etablissements: [
      { nom: "Antoine Sylvere Felix", type: "Collège" },
      { nom: "Just Hyasine", type: "Collège" },
      { nom: "Agricole De Matiti", type: "Lycée" },
      { nom: "Macouria", type: "Lycée" },
    ],
  },
  {
    id: 9,
    nom: "Mana",
    nom_boamp: ["Mana"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
    etablissements: [
      { nom: "Leo Othily", type: "Collège" },
      { nom: "Paule Berthelot", type: "Collège" },
      { nom: "Leopold Elfort", type: "Lycée" },
    ],
  },
  {
    id: 10,
    nom: "Maripasoula",
    nom_boamp: ["Maripa-Soula"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
    etablissements: [
      { nom: "Gran Man Difou", type: "Collège" },
      { nom: "Lpo Maripasoula", type: "Lycée" },
    ],
  },
  {
    id: 11,
    nom: "Matoury",
    nom_boamp: ["Matoury cedex"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
    etablissements: [
      { nom: "Concorde - Maurice Dumesnil", type: "Collège" },
      { nom: "La Canopee", type: "Collège" },
      { nom: "Lise Ophion", type: "Collège" },
      { nom: "Saint-Pierre", type: "Collège" },
      { nom: "Georges Othily (Balata)", type: "Lycée" },
      { nom: "Larivot", type: "Lycée" },
    ],
  },
  {
    id: 12,
    nom: "Montsinery-Tonnegrande",
    nom_boamp: ["Montsinery-Tonnegrande"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
    etablissements: [
      { nom: "Montsinery-Tonnegrande", type: "Collège" },
    ],
  },
  {
    id: 13,
    nom: "Ouanary",
    nom_boamp: ["Ouanary"],
    communaute: "Communauté de Communes de l'Est guyanais",
  },
  {
    id: 14,
    nom: "Papaïchton",
    nom_boamp: ["Papaïchton"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
    etablissements: [
      { nom: "Capitaine Charles Tafanier", type: "Collège" },
    ],
  },
  {
    id: 15,
    nom: "Regina",
    nom_boamp: ["Regina"],
    communaute: "Communauté de Communes de l'Est guyanais",
    etablissements: [
      { nom: "Annexe Pierre Ardinet", type: "Collège" },
    ],
  },
  {
    id: 16,
    nom: "Rémire-Montjoly",
    nom_boamp: ["REMIRE MONTJOLY", "Rémire-Montjoly", "Remire-Montojly"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
    etablissements: [
      { nom: "Auguste Dede", type: "Collège" },
      { nom: "Reeberg Neron", type: "Collège" },
      { nom: "Remire-Montjoly Iii", type: "Collège" },
      { nom: "Sainte-Therese", type: "Collège" },
      { nom: "Lama Prevot", type: "Lycée" },
      { nom: "Sainte-Therese", type: "Lycée" },
    ],
  },
  {
    id: 17,
    nom: "Roura",
    nom_boamp: ["Roura"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
    etablissements: [
      { nom: "Saint-Paul", type: "Collège" },
      { nom: "Saint-Paul", type: "Lycée" },
    ],
  },
  {
    id: 18,
    nom: "Saint-Elie",
    nom_boamp: ["Saint-Elie"],
    communaute: "Communauté de Communes des Savanes",
  },
  {
    id: 19,
    nom: "Saint-Georges",
    nom_boamp: ["Saint Georges", "Saint Georges de l'Oyapock"],
    communaute: "Communauté de Communes de l'Est guyanais",
    etablissements: [
      { nom: "Chlore Constant", type: "Collège" },
      { nom: "Saint-Georges-De-L'Oyapock", type: "Lycée" },
    ],
  },
  {
    id: 20,
    nom: "Saint-Laurent-du-Maroni",
    nom_boamp: ["SAINT LAURENT DU MARONI", "SAINT LAURENT DU MARONI Cedex", "Saint-Laurent du Maroni", "St laurent du maroni"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
    etablissements: [
      { nom: "Agnès Bardury", type: "Collège" },
      { nom: "Albert Londres", type: "Collège" },
      { nom: "Arsene Bouyer D'Angoma", type: "Collège" },
      { nom: "Cecile Cheviet", type: "Collège" },
      { nom: "Eugenie Tell-Eboue", type: "Collège" },
      { nom: "Leodate Volmar", type: "Collège" },
      { nom: "Paul Jean-Louis", type: "Collège" },
      { nom: "Bertene Juminer", type: "Lycée" },
      { nom: "Cecile Cheviet", type: "Lycée" },
      { nom: "Lumina Sophie", type: "Lycée" },
      { nom: "Raymond Tarcy", type: "Lycée" },
      { nom: "Sonia Francius", type: "Lycée" },
    ],
  },
  {
    id: 21,
    nom: "Saül",
    nom_boamp: ["Saül"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
  },
  {
    id: 22,
    nom: "Sinnamary",
    nom_boamp: ["Sinnamary"],
    communaute: "Communauté de Communes des Savanes",
    etablissements: [
      { nom: "Elie Castor", type: "Collège" },
    ],
  },
  { id: 23, nom: "Guyane", nom_boamp: ["Guyane"], communaute: "Guyane" },
  {
    id: 24,
    nom: "Haut-Maroni",
    nom_boamp: ["Haut-Maroni"],
    communaute: "Communauté de Communes de l'Ouest guyanais",
  },
  {
    id: 26,
    nom: "Littoral",
    nom_boamp: ["Littoral"],
    communaute: "Communauté d'Agglomération du Centre Litoral",
  },
  { id: 38, nom: "Oyapock", nom_boamp: ["Oyapock"] },
  { id: 657, nom: "À choisir", nom_boamp: ["À choisir"] },
  { id: 658, nom: "CACL", nom_boamp: ["CACL"] },
  { id: 659, nom: "CCDS", nom_boamp: ["CCDS"] },
  { id: 660, nom: "CCOG", nom_boamp: ["CCOG"] },
  { id: 661, nom: "CCEG", nom_boamp: ["CCEG"] },
];

export function getLocalityReferenceText(): string {
  return JSON.stringify(localityReferences);
}

export function getLocalityReferenceNameFromId(localityId: number | null): string | null {
  return localityId != null
    ? localityReferences.find(l => l.id === localityId)?.nom ?? null
    : null;
}