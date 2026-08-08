import {createContext, type ReactNode, useState,} from "react";

import {useNavigate} from "react-router-dom";

import PageTransition from "../components/PageTransition/PageTransition.tsx";

type TransitionContextType = {
    startTransition: (path: string) => void;
};

export const TransitionContext =
    createContext<TransitionContextType | null>(null);

type TransitionProviderProps = {
    children: ReactNode;
};

export default function TransitionProvider({
                                               children,
                                           }: TransitionProviderProps) {
    const navigate = useNavigate();

    const [destination, setDestination] =
        useState<string | null>(null);

    const [transitioning, setTransitioning] =
        useState(false);

    const [covered, setCovered] =
        useState(false);

    function startTransition(path: string) {
        if (transitioning) {
            return;
        }

        setDestination(path);
        setCovered(false);
        setTransitioning(true);
    }

    function handleCovered() {
        if (!destination) {
            return;
        }

        navigate(destination);

        setCovered(true);
    }

    function handleFinished() {
        setTransitioning(false);
        setCovered(false);
        setDestination(null);
    }

    return (
        <TransitionContext.Provider
            value={{startTransition}}
        >
            {children}

            {transitioning && (
                <PageTransition
                    covered={covered}
                    onCovered={handleCovered}
                    onFinished={handleFinished}
                />
            )}
        </TransitionContext.Provider>
    );
}