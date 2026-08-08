import type {Project} from "../data/Projects.ts";
import ProjectRow from "./ProjectRow.tsx";

type ProjectListProp = {
    projects: Project[];
    selectedIndex: number;
    onSelectedProject: (index: number) => void;
};

export default function ProjectList({
                                        projects,
                                        selectedIndex,
                                        onSelectedProject,
                                    }: ProjectListProp) {
    return (
        <div className="projectList">
            {projects.map((project: Project, index: number) => (
                <ProjectRow
                    key={project.id}
                    project={project}
                    selected={index === selectedIndex}
                    onSelect={() => {
                        if (selectedIndex == index) {
                            window.open(project.githubUrl, "_blank")
                        }
                        onSelectedProject(index)
                    }}
                />
            ))}
        </div>
    );
}