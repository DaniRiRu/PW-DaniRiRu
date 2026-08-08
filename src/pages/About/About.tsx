import "./About.css";

import BackButton from "../../components/BackButton/BackButton.tsx";
import Modal from "../../components/GlobalModal/Modal.tsx";
import usePageTransition from "../../hooks/usePageTransition.ts";
import profilepicture from "../../assets/profilepicture.jpg"

export default function About() {
    const {startTransition} = usePageTransition();

    return (
        <main className="about-page">
            <header>
                About me
            </header>
            <p>
                a lil bit about me :)
            </p>
            <div className="about-modal">
                <Modal title="Hi, I'm Dani">
                    <div className="about-modal-content">
                        <div className="about-modal-photo">
                            <img
                                src={profilepicture}
                                alt="Dani"
                            />
                        </div>

                        <p className="about-modal-text">
                            Hi, I'm an aspiring engineer
                            and recent first-class graduate. I made this personal project
                            because I love the Persona games' style, and thought it'd be
                            a fun way to show off my frontend skills. In my spare time I
                            compete in volleyball, work out, and play games. Hope you
                            enjoy — and follow my socials :D.
                            THIS IS NON-PROFIT AND I DO NOT OWN PERSONA IN ANY WAY
                        </p>
                    </div>

                </Modal>
            </div>

            <BackButton
                onBack={() => startTransition("/Home")}
            />
        </main>
    );
}