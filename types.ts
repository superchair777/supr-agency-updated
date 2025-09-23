export interface ApplicantData {
  // Personal Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;

  // Physical Attributes
  height: string;
  weight: string;
  bustChest: string;
  waist: string;
  hips: string;
  shoeSize: string;
  eyeColor: string;
  hairColor: string;

  // Media
  photos: FileList | null;
  videos: FileList | null;

  // Social Media
  instagram: string;
  tiktok: string;
  twitter: string;
  youtube: string;
  linkedin: string;
  facebook: string;
  
  // Experience & Additional Info
  modelingExperience: string;
  specialSkills: string;
  languagesSpoken: string;
  biography: string;
  availability: string;
}
