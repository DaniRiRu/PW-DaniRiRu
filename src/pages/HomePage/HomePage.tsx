import MenuList from "../../components/MenuList";

import aboutPreview from "../../assets/aboutmenu.png";
import contactPreview from "../../assets/contactmenu.png";
import resumePreview from "../../assets/resumemenu.png";
import projectsPreview from "../../assets/projectsmenu.png";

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
            href: "https://drive.google.com/uc?export=download&id=1p5TFEfFLipTX7SDUoeLAS4S2Q3FnxxZl",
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