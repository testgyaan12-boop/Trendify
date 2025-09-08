"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Imam John Doe",
    role: "Head Imam",
    avatar: "https://picsum.photos/100/100?random=1",
    bio: "Imam John has been serving the community for over 20 years, specializing in Fiqh and Tafsir.",
    initials: "ID"
  },
  {
    name: "Sheikh Jane Smith",
    role: "Quranic Studies",
    avatar: "https://picsum.photos/100/100?random=2",
    bio: "An expert in Tajweed and Quranic recitation, Sheikh Jane leads our Hifz program.",
    initials: "JS"
  },
  {
    name: "Ali Khan",
    role: "Youth Coordinator",
    avatar: "https://picsum.photos/100/100?random=3",
    bio: "Ali is passionate about engaging the youth with fun and educational Islamic activities.",
    initials: "AK"
  },
   {
    name: "Fatima Ahmed",
    role: "Community Outreach",
    avatar: "https://picsum.photos/100/100?random=4",
    bio: "Fatima coordinates our community events and interfaith dialogue initiatives.",
    initials: "FA"
  },
];

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Our Team</h1>
        <p className="text-muted-foreground">
          Meet the dedicated individuals serving our community.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {teamMembers.map((member) => (
          <Card key={member.name}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="person" />
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{member.name}</CardTitle>
                <p className="text-sm text-primary">{member.role}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{member.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
