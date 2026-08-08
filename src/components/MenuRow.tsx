type MenuRowProps = {
    label: string;
    selected: boolean;
    animKey: number;
    onClick: () => void;
    onMouseEnter: () => void;
};

export default function MenuRow({
                                    label,
                                    selected,
                                    animKey,
                                    onClick,
                                    onMouseEnter,
                                }: MenuRowProps) {
    return (
        <button
            type="button"
            className={`menu-row ${
                selected ? "menu-row--selected" : ""
            }`}
            onClick={onClick}
            onMouseEnter={onMouseEnter}
        >
            <div className="menu-row__plate">
                <div
                    key={
                        selected
                            ? `selected-${animKey}`
                            : "idle"
                    }
                    className="menu-row__red"
                />

                <div className="menu-row__white"/>

                <div className="menu-row__black"/>

                <h1 className="menu-row__label">
                    {label}
                </h1>
            </div>
        </button>
    );
}