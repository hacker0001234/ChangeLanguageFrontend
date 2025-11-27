import {getLanguage} from "../functions/getLanguage.ts";
import {changeLanguage} from "../functions/changeLanguage.ts";

export default function ChangeLanguage(){


    return(
        <>
            <h1>{getLanguage("change.title")}</h1>
            <button onClick={() => changeLanguage("ua")}>{getLanguage("change.ukraine")}</button>
            <button onClick={() => changeLanguage("en")}>{getLanguage("change.english")}</button>
            <button onClick={() => window.location.href="/"}>{getLanguage("change.button.prev")}</button>
        </>
    )
}