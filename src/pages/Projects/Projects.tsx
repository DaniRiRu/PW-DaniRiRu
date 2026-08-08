import {useState} from "react";

import BackButton from "../../components/BackButton/BackButton.tsx";
import ProjectList from "../../components/ProjectList.tsx";

import {projects} from "../../data/Projects.ts";


import "./Projects.css";
import usePageTransition from "../../hooks/usePageTransition.ts";

export default function Projects() {
    const [selectedIndex, setSelectedIndex] =
        useState(1);
    const {startTransition} = usePageTransition();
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
                onBack={() => startTransition("/Home")
                }
            />
        </main>
    );
}