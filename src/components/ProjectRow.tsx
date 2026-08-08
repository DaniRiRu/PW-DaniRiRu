import type {Project} from "../data/Projects.ts";

type ProjectProp = {
    project: Project;
    selected: boolean;
    onSelect: () => void;
};

export default function ProjectRow({
                                       project,
                                       selected,
                                       onSelect,
                                   }: ProjectProp) {
    return (
        <button
            type="button"
            className={`project-row ${
                selected ? "project-row--selected" : ""
            }`}
            onClick={onSelect}
            aria-pressed={selected}
        >
            <div className="project-row-summary">
                <div className="project-row-number">
                    <span>No.</span>
                    <strong>{project.id}</strong>
                </div>

                <div className="project-row-heading">
                    <h2>{project.title}</h2>
                    <span>{project.status}</span>
                </div>
            </div>

            <div className="project-row-expanded">
                <p>{project.description}</p>
                <strong>{project.year}</strong>
                <strong>{project.techStack}</strong>
            </div>
        </button>
    );
}