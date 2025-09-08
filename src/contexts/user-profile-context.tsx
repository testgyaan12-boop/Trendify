"use client";

import type { UserProfile } from "@/lib/types";
import { type ReactNode, createContext, useContext, useState } from "react";

const defaultProfile: UserProfile = {
  age: 30,
  weight: 70,
  fitnessGoals: "general_fitness",
  experienceLevel: "intermediate",
  dietaryRestrictions: "None",
  foodPreferences: "Likes spicy food",
  availableEquipment: "Dumbbells, resistance bands",
  workoutPreferences: "A mix of cardio and strength training",
};

type UserProfileContextType = {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
};

const UserProfileContext = createContext<UserProfileContextType | undefined>(
  undefined
);

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  return (
    <UserProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const context = useContext(UserProfileContext);
  if (context === undefined) {
    throw new Error("useUserProfile must be used within a UserProfileProvider");
  }
  return context;
}
