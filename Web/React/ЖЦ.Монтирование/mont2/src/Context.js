import React, { useState, createContext } from "react";
import HomePage from "./HomePage";
import PopupCreatingButton from "./PopupCreatingButton";


export const PopupContext = createContext(null);

const App = () => {
    const [popup, setPopup] = useState(null);


    const renderPopup = () => {
        if (popup == null) return null;
        return (
            <dialog open>
                {popup}
                <div>
                    <button onClick={() => setPopup(null)}>
                        Close
                    </button>
                </div>
            </dialog>
        );
    };

    return (
        <main>
            <PopupContext.Provider value={setPopup}>
                <HomePage />
            </PopupContext.Provider>
            {renderPopup()}
        </main>
    );
};

export default App;