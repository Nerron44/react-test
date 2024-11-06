import React from "react";
import PopupCreatingButton from "./PopupCreatingButton";

const HomePage = () => {
    return (
        <div>
            <p>Пример создания диалоговых окон</p>
            <PopupCreatingButton>
                Нажми на меня!
            </PopupCreatingButton>
        </div>
    );
};

export default HomePage;