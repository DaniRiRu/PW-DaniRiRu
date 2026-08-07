export type Project = {
    id: number;
    title: string;
    status: "COMPLETED" | "INPROGRESS" | "ARCHIEVED"
    year: string;
    description: string;
    techStack: string;
    githubUrl: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "TaskTurtles",
        year: "2025-26",
        description: "ui live imporvement app in a team of 5 for university disseration",
        status: "COMPLETED",
        techStack: "Nuxt.js, Firebase, Docker, Rust",
        githubUrl: "https://github.com/DaniRiRu"
    },
    {
        id: 2,
        title: "AirTime",
        year: "2025-26",
        description: "iot device volleyball tracker that was shipped to volleyall teams in my aea",
        status: "COMPLETED",
        techStack: "C++",
        githubUrl: "https://github.com/DaniRiRu"
    },
    {
        id: 3,
        title: "Lotus",
        year: "2025-26",
        description: "Hospital Booking App made for university group project",
        status: "ARCHIEVED",
        techStack: "Java spring, Java swing",
        githubUrl: "https://github.com/DaniRiRu"
    },
    {
        id: 4,
        title: "Shell in c#",
        year: "2025-26",
        description: "Making my own hell in c# with help from codecrafters",
        status: "INPROGRESS",
        techStack: "C#",
        githubUrl: "https://github.com/DaniRiRu"
    },
    {
        id: 5,
        title: "PersonalWebsite",
        year: "2025-26",
        description: "what your looking at right now ;) inspired from the persona games",
        status: "ARCHIEVED",
        techStack: "React.ts",
        githubUrl: "https://github.com/DaniRiRu"
    },
    {
        id: 6,
        title: "OffSeason",
        year: "2025-26",
        description: "Gym/Sports tracking app with calometric calculator and social feature",
        status: "INPROGRESS",
        techStack: "ASP.NET, react.ts",
        githubUrl: "https://github.com/DaniRiRu"
    },
    {
        id: 7,
        title: "Java Assembler",
        year: "2025-26",
        description: "Built an assembler that converts a made up version of assembly code in java",
        status: "INPROGRESS",
        techStack: "Java",
        githubUrl: "https://github.com/DaniRiRu"
    },

];