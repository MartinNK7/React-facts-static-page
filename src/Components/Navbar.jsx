import ReactLogo from "/public/react.png"

function Navbar(){
    return(
        <header>
            <nav>
                <img src={ReactLogo} className="ReactLogo"></img>
                <span className="ReactFacts">ReactFacts</span>
            </nav>
        </header>
    )
}

export default Navbar