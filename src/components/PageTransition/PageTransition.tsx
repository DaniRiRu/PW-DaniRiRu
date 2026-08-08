import {motion} from "framer-motion";

import transitionVideo from "../../assets/transition.mp4";

import "./PageTransition.css";

type PageTransitionProps = {
    covered: boolean;
    onCovered: () => void;
    onFinished: () => void;
};

export default function PageTransition({
                                           covered,
                                           onCovered,
                                           onFinished,
                                       }: PageTransitionProps) {
    return (
        <div className="page-transition-overlay">

            {/* =========================
                VIDEO LAYER
            ========================= */}

            <motion.video
                className="page-transition-video"
                src={transitionVideo}
                autoPlay
                muted
                playsInline

                initial={{
                    x: "-110%",
                }}

                animate={{
                    x: covered
                        ? "110%"
                        : "0%",
                }}

                transition={{
                    duration: 0.55,
                    ease: [
                        0.76,
                        0,
                        0.24,
                        1,
                    ],
                }}

                onAnimationComplete={() => {
                    /*
                     * Video has reached the centre
                     * and covered the old page.
                     *
                     * Tell the provider it can
                     * navigate now.
                     */
                    if (!covered) {
                        onCovered();
                    }
                }}
            />

            {/* =========================
                RED REAR LAYER
            ========================= */}

            <motion.div
                className="
                    page-transition-block
                    page-transition-block--red
                "

                initial={{
                    x: "-110%",
                }}

                animate={{
                    x: covered
                        ? "110%"
                        : "0%",
                }}

                transition={{
                    duration: 0.5,

                    delay: covered
                        ? 0.03
                        : 0.04,

                    ease: [
                        0.76,
                        0,
                        0.24,
                        1,
                    ],
                }}
            />

            {/* =========================
                WHITE ACCENT LAYER
            ========================= */}

            <motion.div
                className="
                    page-transition-block
                    page-transition-block--white
                "

                initial={{
                    x: "-110%",
                }}

                animate={{
                    x: covered
                        ? "110%"
                        : "0%",
                }}

                transition={{
                    duration: 0.52,

                    delay: covered
                        ? 0.08
                        : 0.08,

                    ease: [
                        0.76,
                        0,
                        0.24,
                        1,
                    ],
                }}

                onAnimationComplete={() => {
                    /*
                     * Only finish when we're
                     * on the EXIT half.
                     */
                    if (covered) {
                        onFinished();
                    }
                }}
            />

        </div>
    );
}