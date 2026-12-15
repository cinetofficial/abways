// Demo photography (Unsplash licence: free to use, no attribution required).
// Swap any of these for your own project, team and client photos when they're available.

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export type Photo = { src: string; alt: string };

export const industryPhotos: Record<string, Photo> = {
  "real-estate": { src: u("1545324418-cc1a3fa10c00"), alt: "Modern high-rise apartment building" },
  education: { src: u("1509062522246-3755977927d7"), alt: "Teacher presenting to students in a classroom" },
  "msme-manufacturing": { src: u("1581091212991-8891c7d4bd9b"), alt: "Engineers working on a factory floor" },
  "d2c-ecommerce": { src: u("1566576721346-d4a3b4eaeb55"), alt: "Person handing over a delivery box" },
  "professional-services": { src: u("1517048676732-d65bc937f952"), alt: "Professionals in a business meeting" },
};

export const featuredBuilding: Photo = { src: u("1624204386084-dd8c05e32226"), alt: "Modern apartment building with glass balconies" };

/** Campaign visuals for the case study slots, keyed by industry title. */
export const casePhotos: Record<string, Photo> = {
  "Real Estate & Property": { src: u("1479839672679-a46483c0e7c8"), alt: "White modern residential building under a blue sky" },
  "Education & Training": { src: u("1758270704262-ecc82b23dc37"), alt: "Lecturer teaching students in a classroom" },
  "D2C & E-commerce": { src: u("1580674285054-bed31e145f59"), alt: "Stack of shipping boxes in a delivery van" },
};
export const strategyPhoto: Photo = { src: u("1758691736872-61a1f75fe2d5"), alt: "Team planning a strategy with sticky notes on a glass wall" };

export const insightPhotos: Photo[] = [
  { src: u("1553877522-43269d4ea984"), alt: "Marketer working on a laptop" },
  { src: u("1561070791-2526d30994b5"), alt: "Brand colour swatch book" },
  { src: u("1551288049-bebda4e38f71"), alt: "Performance analytics graphs on a laptop screen" },
  { src: u("1529119368496-2dfda6ec2804"), alt: "Person pointing at a plan pinned to a wall" },
  { src: u("1563986768494-4dee2763ff3f"), alt: "Person using a laptop and a smartphone" },
  { src: u("1759215524472-1b0686fdbd87"), alt: "Hands holding a phone showing a social media feed" },
  { src: u("1460925895917-afdab827c52f"), alt: "Laptop showing charts on a glass table" },
];

export const teamPhotos: Photo[] = [
  { src: u("1560250097-0b93528c311a"), alt: "Portrait of a team member" },
  { src: u("1573497019940-1c28c88b4f3e"), alt: "Portrait of a team member" },
  { src: u("1629425733761-caae3b5f2e50"), alt: "Portrait of a team member" },
  { src: u("1627161683077-e34782c24d81"), alt: "Portrait of a team member" },
];

export const avatarPhotos: Photo[] = [
  { src: u("1573496359142-b8d87734a5a2"), alt: "" },
  { src: u("1765005204058-10418f5123c5"), alt: "" },
  { src: u("1781888681811-332968760c2a"), alt: "" },
];
