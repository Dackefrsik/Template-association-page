import About from "./tabs/About";
import Board from "./tabs/Board";
import Contact from "./tabs/Contact";
import Events from "./tabs/Events";
import Programs from "./tabs/Programs";


function Main({tabb} :{tabb : String}){
    
    return(
        <main className="main-background-color">
            {tabb == "About" ? <About/> : ""}
            {tabb == "Programs" ? <Programs/> : ""}
            {tabb == "Board" ? <Board/> : ""}
            {tabb == "Contact" ? <Contact/> : ""}
            {tabb == "Events" ? <Events/> : ""}
        </main>
    )
}

export default Main