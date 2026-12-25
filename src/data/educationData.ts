export type Education = {
  school: string;
  degree: string;
  cgpa?: string;
  dates: string;
  location: string;
  coursework: string[];
};

export const education: Education = {
  school: "Savitribai Phule Pune University (SPPU)",
  degree: "B.E. in Computer Engineering (Ongoing)",
  dates: "Aug 2023 - 2027",
  location: "Pune, India",
  coursework: [
    "Data Structures & Algorithms (C++)",
    "Operating Systems",
    "Database Management Systems",
    "Computer Networks",
    "Software Engineering",
  ],
};
