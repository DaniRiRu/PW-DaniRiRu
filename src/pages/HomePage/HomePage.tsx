import MenuList from "../../components/MenuList";

import aboutPreview from "../../assets/hero.png";
import resumePreview from "../../assets/hero.png";
import contactPreview from "../../assets/hero.png";
import projectsPreview from "../../assets/vite.svg";

import "./HomePage.css";

export default function MainMenu() {
    const menuItems = [
        {
            label: "About",
            route: "/About",
            image: aboutPreview,
        },
        {
            label: "Projects",
            route: "/Projects",
            image: projectsPreview,
        },
        {
            label: "Resume",
            route: "/Resume",
            image: resumePreview,
        },
        {
            label: "Contact",
            route: "/Contact",
            image: contactPreview,
        },
    ];

    return (
        <main className="main-menu-page">
            <MenuList items={menuItems}/>
        </main>
    );
}