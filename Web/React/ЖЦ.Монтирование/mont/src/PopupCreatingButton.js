import React, { useContext } from "react";
import { PopupContext } from "./Context";

const PopupCreatingButton = (props) => {
    const setPopup = useContext(PopupContext);

    const myPopup = (
        <div>
            <h3>Popup</h3>
            <p>Вы нажали на кнопку</p>
        </div>
    );

    return (
        <button onClick={() => setPopup(myPopup)}>
            {props.children}
        </button>

    );
};

export default PopupCreatingButton;