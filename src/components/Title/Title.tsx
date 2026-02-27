import "./Title.css"
import { logorickandmorty } from "../../assets" 

interface Props {
    texto: string;
}

function Title({ texto }: Props) {
    return (
        <header className="title-container">
            <div className="logo-box">
                <img 
                    src={logorickandmorty} 
                    alt="Rick and Morty Logo" 
                    className="logo-image" 
                />
            </div>
            <h1 className="title-text">{texto}</h1>
        </header>
    )
}

export default Title;