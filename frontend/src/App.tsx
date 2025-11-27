import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import MainPage from "./pages/MainPage.tsx";
import ChangeLanguage from "./pages/ChangeLanguage.tsx";

function App() {

  return (
    <BrowserRouter>
        <Routes>
            <Route path={"/"} element={<MainPage/>}/>
            <Route path={"/change"} element={<ChangeLanguage/>}/>
        </Routes>

    </BrowserRouter>
  )
}

export default App
