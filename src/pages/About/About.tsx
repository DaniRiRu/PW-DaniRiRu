import "./About.css"
import BackButton from "../../components/BackButton/BackButton.tsx";
import usePageTransition from "../../hooks/usePageTransition.ts";

export default function About() {
    const {startTransition} = usePageTransition()
    return (
        <main className="about-page">
            <header>
                About me
            </header>
            <p>
                a lil bit about me :)
            </p><h1>
        </h1><BackButton
            onBack={() => startTransition("/Home")}/>
        </main>
    );

}