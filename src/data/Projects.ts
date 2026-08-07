export type Project = {
    id: number;
    title: string;
    status: "COMPLETED" | "INPROGRESS" | "ARCHIEVED"
    year: string;
    description: string;
}

export const projects: Project[] =[
    {
        id: 1,
        title: "TaskTurtles",
        year: "2025-26",
        description: "ui live imporvement app UNI DISS",
        status: "COMPLETED"
    },
    {
        id: 2,
        title: "AirTime",
        year: "2025-26",
        description: "iot device volleyball tracker",
        status: "COMPLETED"
    },
    {
        id: 3,
        title: "Lotus",
        year: "2025-26",
        description: "Hospital Booking App",
        status: "ARCHIEVED"
    },
    {
        id: 4,
        title: "Shell in c#",
        year: "2025-26",
        description: "Making my own hell in c# with help from codecrafters",
        status: "INPROGRESS"
    },
    {
        id: 5,
        title: "PersonalWebsite",
        year: "2025-26",
        description: "what your looking at right now",
        status: "ARCHIEVED"
    },
    {
        id: 6,
        title: "OffSeason",
        year: "2025-26",
        description: "Gym/Sports tracking app with calometric calculator and social feature",
        status: "INPROGRESS"
    },

];