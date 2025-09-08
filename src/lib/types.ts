export type UserProfile = {
  age: number;
  weight: number;
  fitnessGoals: "weight_loss" | "muscle_gain" | "general_fitness";
  experienceLevel: "beginner" | "intermediate" | "advanced";
  dietaryRestrictions: string;
  foodPreferences: string;
  availableEquipment: string;
  workoutPreferences: string;
};
