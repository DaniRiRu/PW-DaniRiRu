import "./Contact.css";
import BackButton from "../../components/BackButton/BackButton.tsx";
import usePageTransition from "../../hooks/usePageTransition.ts";
import github from "../../assets/github.png";
import linkedin from "../../assets/linkedin.png";
import resume from "../../assets/resumemenu.png";
import instagram from "../../assets/contactmenu.png";

export default function Contact() {
    const {startTransition} = usePageTransition();

    return (
        <main className="contact-page">
            <header>
                Contact
            </header>

            <p>
                Contact or link with me through these platforms
            </p>

            <div className="contact-links">

                {/* First row */}
                <div className="contact-row">

                    <a
                        href="https://github.com/DaniRiRu"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        <img src={github} alt="GitHub"/>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/daniel-jose-riveiro-ruano-450939293/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        <img src={linkedin} alt="LinkedIn"/>
                    </a>

                    <a
                        href="mailto:djrruano@gmail.com"
                        aria-label="Email me"
                    >
                        <img src={resume} alt="Email"/>
                    </a>

                </div>


                {/* Second row */}
                <div className="contact-row">

                    <a
                        href="instagram"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Link 4"
                    >
                        <img src={instagram} alt="Link 4"/>
                    </a>

                </div>

            </div>

            <BackButton
                onBack={() => startTransition("/Home")}
            />
        </main>
    );
}