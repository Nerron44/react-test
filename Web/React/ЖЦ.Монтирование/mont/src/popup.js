import React, {useContext} from "react";
import {PopupContext} from "./Context";
const HomePage = () => {

    return (
        <div>
            <PopupContext.Consumer>
                {(data)=>{
                    console.log(data)
                }}
            </PopupContext.Consumer>
            <p>Пример создания диалоговых окон</p>
            <PopupCreatingButton>
                Click me!
            </PopupCreatingButton>
        </div>
    )
}
