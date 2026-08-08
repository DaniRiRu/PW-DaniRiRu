import type {ReactNode} from "react";
import "./Modal.css";

type ModalProps = {
    title?: string;
    children: ReactNode;
};

export default function Modal({
                                  title,
                                  children,
                              }: ModalProps) {
    return (
        <div className="modal">
            <div className="modal__frame">
                {title && (
                    <h2 className="modal__title">
                        {title}
                    </h2>
                )}

                <div className="modal__content">
                    {children}
                </div>
            </div>

            <span
                className="modal__shard modal__shard--left"
                aria-hidden="true"
            />

            <span
                className="modal__shard modal__shard--right"
                aria-hidden="true"
            />
        </div>
    );
}