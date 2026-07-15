export type PageType =
  | 'home'
  | 'about'
  | 'features'
  | 'vehicles'
  | 'characters'
  | 'map'
  | 'gallery'
  | 'news'
  | 'download'
  | 'contact';

export type GraphicQuality = 'low' | 'high' | 'max';

export interface Faction {
  id: string;
  name: string;
  description: string;
  perks: string[];
  vehicle: string;
  territory: string;
  image: string;
}

export interface GameFeature {
  id: string;
  title: string;
  description: string;
  category: 'world' | 'customization' | 'gameplay' | 'multiplayer';
  iconName: string;
  highlight: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  category: 'Supercar' | 'Motorcycle' | 'Utility/Truck' | 'Aviation' | 'Marine';
  speed: number; // 1-100
  handling: number; // 1-100
  armor: number; // 1-100
  drift: number; // 1-100
  description: string;
  basePrice: string;
  image: string;
  engineSound: string;
}

export interface Character {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  specialAbility: string;
  abilityDescription: string;
  age: number;
  homeDistrict: string;
  voiceLine: string;
  bio: string;
  attributes: {
    stamina: number;
    shooting: number;
    driving: number;
    stealth: number;
  };
  outfits: {
    name: string;
    description: string;
    icon: string;
    previewStyle: string; // Tailwinds classes or details
  }[];
}

export interface MapLocation {
  id: string;
  name: string;
  category: 'Infrastructure' | 'Natural' | 'Residences' | 'Security';
  x: number; // percentage coordinate 0-100
  y: number; // percentage coordinate 0-100
  description: string;
  keyFeature: string;
  threatLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
  imagePlaceholder: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Action' | 'Environments' | 'Vehicles' | 'Missions';
  image: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Update' | 'Event' | 'Dev Blog' | 'Community';
  excerpt: string;
  content: string;
  image: string;
  readTime: string;
  author: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Gameplay' | 'Technical' | 'Multiplayer';
}

export interface SystemRequirement {
  os: string;
  cpu: string;
  ram: string;
  gpu: string;
  storage: string;
  directX: string;
}
