import {useState} from "react";
import {useNavigate} from "react-router-dom";

import BackButton from "../../components/BackButton/BackButton.tsx";
import ProjectList from "../../components/ProjectList.tsx";

import {projects} from "../../data/Projects.ts";


import "./Projects.css";

export default function Projects() {
    const [selectedIndex, setSelectedIndex] =
        useState(1);
    const navigate = useNavigate()
    return (
        <main className="projects-page">
            <header>
                Projects
            </header>

            <p>
                Choose a project
            </p>

            <h1>
                Projects
            </h1>

            <ProjectList
                projects={projects}
                selectedIndex={selectedIndex}
                onSelectedProject={setSelectedIndex}
            />

            <BackButton
                onBack={() => navigate("/Home")
                }
            />
        </main>
    );
}