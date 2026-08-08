import {useState} from "react";

import MenuRow from "./MenuRow";
import usePageTransition from "../hooks/usePageTransition";

type MenuItem =
    | {
    label: string;
    route: string;
    href?: never;
    image: string;
}
    | {
    label: string;
    href: string;
    route?: never;
    image: string;
};

type MenuListProps = {
    items: MenuItem[];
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

        setAnimKey((current) => current + 1);
    }

    function handleClick(item: MenuItem) {
        if ("href" in item) {
            // @ts-expect-error
            // eslint-disable-next-line react-hooks/immutability
            window.location.href = item.href;
            return;
        }

        startTransition(item.route);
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
                        key={item.label}
                        label={item.label}
                        selected={index === selectedIndex}
                        animKey={animKey}
                        onMouseEnter={() => selectRow(index)}
                        onClick={() => handleClick(item)}
                    />
                ))}
            </nav>
        </>
    );
}