import {useEffect} from "react";
import "./BackButton.css";

type BackButtonProp = {
    onBack: () => void;
};

export default function BackButton({
                                       onBack,
                                   }: BackButtonProp) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {

            if (
                event.key.toLowerCase() === "c" &&
                !event.repeat
            ) {
                onBack();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [onBack]);

    return (
        <button
            type="button"
            className="back-button"
            onClick={onBack}
        >
      <span className="back-button__key">
        C
      </span>

            <span className="back-button__text">
        Back
      </span>
        </button>
    );
}