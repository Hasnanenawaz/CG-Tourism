export interface DistrictData {
  name: string;
  code: string;
  latitude: number;
  longitude: number;
  destinations: string[];
}

export const CHHATTISGARH_DISTRICTS: DistrictData[] = [
  { name: "Raipur", code: "RPR", latitude: 21.2514, longitude: 81.6296, destinations: ["raipur"] },
  { name: "Bastar", code: "BST", latitude: 19.1160, longitude: 82.0000, destinations: ["jagdalpur", "chitrakote-falls", "tirathgarh-falls", "kanger-valley"] },
  { name: "Durg", code: "DRG", latitude: 21.1904, longitude: 81.2849, destinations: [] },
  { name: "Bilaspur", code: "BLS", latitude: 22.0796, longitude: 82.1391, destinations: ["achanakmar-wildlife-sanctuary"] },
  { name: "Rajnandgaon", code: "RJN", latitude: 21.0974, longitude: 81.0331, destinations: ["dongargarh"] },
  { name: "Jashpur", code: "JSP", latitude: 22.8852, longitude: 84.1393, destinations: [] },
  { name: "Surguja", code: "SRG", latitude: 23.1159, longitude: 83.2024, destinations: ["ambikapur", "mainpat"] },
  { name: "Kawardha", code: "KWD", latitude: 22.0092, longitude: 81.2323, destinations: ["kawardha"] },
  { name: "Kanker", code: "KNK", latitude: 20.2720, longitude: 81.4921, destinations: ["kanker"] },
  { name: "Dantewada", code: "DTW", latitude: 18.8953, longitude: 81.3479, destinations: ["dantewada"] },
  { name: "Raigarh", code: "RGH", latitude: 21.8974, longitude: 83.3950, destinations: [] },
  { name: "Mahasamund", code: "MSM", latitude: 21.1076, longitude: 82.0950, destinations: ["sirpur"] },
  { name: "Dhamtari", code: "DMT", latitude: 20.7090, longitude: 81.5484, destinations: ["gangrel-dam"] },
  { name: "Gariaband", code: "GRB", latitude: 20.6293, longitude: 82.0690, destinations: ["barnawapara-wildlife-sanctuary"] },
  { name: "Kondagaon", code: "KDG", latitude: 19.5936, longitude: 81.6608, destinations: [] },
  { name: "Narayanpur", code: "NRP", latitude: 19.7000, longitude: 81.2333, destinations: [] },
  { name: "Bijapur", code: "BJP", latitude: 18.8311, longitude: 80.7992, destinations: [] },
  { name: "Sukma", code: "SKM", latitude: 18.3939, longitude: 81.6613, destinations: [] },
];
