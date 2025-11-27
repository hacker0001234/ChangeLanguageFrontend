import {getLanguage} from "../functions/getLanguage.ts";

export default function MainPage(){

    return(
        <>
            <h1>{getLanguage("main.title")}</h1>
            <h2>{getLanguage("main.underTitle")}</h2>
            <button onClick={() => window.location.href="/change"}>{getLanguage("main.button.next")}</button>
        </>
    )
}