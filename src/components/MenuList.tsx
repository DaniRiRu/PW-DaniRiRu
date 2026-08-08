import {useState} from "react";

import MenuRow from "./MenuRow";
import usePageTransition from "../hooks/usePageTransition";

type MenuListProps = {
    items: {
        label: string;
        route: string;
        image: string;
    }[];
};

export default function MenuList({
                                     items,
                                 }: MenuListProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [animKey, setAnimKey] = useState(0);

    const {startTransition} = usePageTransition();

    function selectRow(index: number) {
        if (index === selectedIndex) {
            return;
        }

        setSelectedIndex(index);

        setAnimKey(
            (current) => current + 1
        );
    }

    return (
        <>
            <div className="menu-preview">
                <img
                    key={items[selectedIndex].image}
                    className="menu-preview__image"
                    src={items[selectedIndex].image}
                    alt=""
                />
            </div>

            <nav className="menu-list">
                {items.map((item, index) => (
                    <MenuRow
                        key={item.route}
                        label={item.label}
                        selected={
                            index === selectedIndex
                        }
                        animKey={animKey}
                        onMouseEnter={() =>
                            selectRow(index)
                        }
                        onClick={() =>
                            startTransition(item.route)
                        }
                    />
                ))}
            </nav>
        </>
    );
}