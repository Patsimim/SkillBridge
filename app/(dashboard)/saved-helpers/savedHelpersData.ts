export type HelperStatus = "available" | "busy";

export interface SavedHelper {
  id: string;
  name: string;
  role: string;
  employmentType: string;
  rating: number;
  reviewCount: number;
  location: string;
  distanceKm: number;
  status: HelperStatus;
  skills: string[];
  experience: string;
  avatarInitials: string;
}

export const savedHelpers: SavedHelper[] = [
  {
    id: "maria-santos",
    name: "Maria Santos",
    role: "House Helper",
    employmentType: "Part-time",
    rating: 4.8,
    reviewCount: 32,
    location: "San Juan, Siquijor",
    distanceKm: 3,
    status: "available",
    skills: ["House Cleaning", "Laundry", "Cooking"],
    experience: "3+ years experience",
    avatarInitials: "MS",
  },
  {
    id: "jayson-ramirez",
    name: "Jayson Ramirez",
    role: "Gardener",
    employmentType: "Part-time",
    rating: 4.7,
    reviewCount: 18,
    location: "Lazi, Siquijor",
    distanceKm: 7,
    status: "available",
    skills: ["Gardening", "Minor Repairs", "Delivery"],
    experience: "2+ years experience",
    avatarInitials: "JR",
  },
  {
    id: "angelica-cruz",
    name: "Angelica Cruz",
    role: "Caregiver",
    employmentType: "Full-time",
    rating: 4.9,
    reviewCount: 27,
    location: "Larena, Siquijor",
    distanceKm: 10,
    status: "available",
    skills: ["Elderly Care", "Cooking", "Housekeeping"],
    experience: "5+ years experience",
    avatarInitials: "AC",
  },
  {
    id: "renz-dalumpines",
    name: "Renz Dalumpines",
    role: "Helper / Driver",
    employmentType: "Part-time",
    rating: 4.6,
    reviewCount: 12,
    location: "Siquijor, Siquijor",
    distanceKm: 12,
    status: "busy",
    skills: ["Driving", "Errands", "Heavy Lifting"],
    experience: "4+ years experience",
    avatarInitials: "RD",
  },
  {
    id: "leah-villanueva",
    name: "Leah Villanueva",
    role: "House Helper",
    employmentType: "Part-time",
    rating: 4.8,
    reviewCount: 21,
    location: "Poblacion, Siquijor",
    distanceKm: 15,
    status: "available",
    skills: ["Cleaning", "Laundry", "Cooking"],
    experience: "3+ years experience",
    avatarInitials: "LV",
  },
  {
    id: "leah-villanueva",
    name: "Leah Villanueva",
    role: "House Helper",
    employmentType: "Part-time",
    rating: 4.8,
    reviewCount: 21,
    location: "Poblacion, Siquijor",
    distanceKm: 15,
    status: "available",
    skills: ["Cleaning", "Laundry", "Cooking"],
    experience: "3+ years experience",
    avatarInitials: "LV",
  },
];
