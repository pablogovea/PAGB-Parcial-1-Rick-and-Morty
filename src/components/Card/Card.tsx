import "./Card.css"

/**
 * 1. INTERFACE (CONTRATO DE DATOS):
 * En TypeScript, esto es vital. Define qué datos EXACTOS necesita la carta para funcionar.
 * Si olvidas pasar uno en App.tsx, el editor te marcará error.
 */
interface Props {
    imagen: string;
    nombre: string;
    status: string;    
    especie: string;
    locacion: string;
    primerEpisodio: string; 
    accion: () => void; // Una función que no devuelve nada (el toggle)
    estado: boolean;    // Para saber si la carta debe resaltar o cambiar algo
}

/**
 * 2. DESTRUCTURACIÓN DE PROPS:
 * Extraemos las variables directamente para no tener que escribir "props.nombre"
 */
function Card({ imagen, nombre, status, especie, locacion, primerEpisodio, accion, estado }: Props) {
    return (
        /* 3. CLASES DINÁMICAS (Template Literals):
           Esta es una técnica de examen muy común. 
           Si 'estado' es true, la carta tendrá dos clases: "card-container" y "card-active".
           Esto permite cambiar el color del borde o sombra con CSS cuando se activa.
        */
        <article className={`card-container ${estado ? "card-active" : ""}`}>
            
            {/* 4. MANEJO DE IMÁGENES:
                Siempre usa el 'alt' con el nombre del personaje por accesibilidad. */}
            <div className="card-image-box">
                <img src={imagen} alt={nombre} />
            </div>

            <div className="card-info-box">
                <div className="info-section">
                    <h2 className="char-name">{nombre}</h2>
                    <div className="char-status">
                        {/* 5. ESTILO BASADO EN VALORES DE LA API:
                           Convertimos el status (Alive, Dead) a minúsculas para usarlo como clase CSS.
                           Ej: si status es "Dead", la clase será "status-dot dead" (color rojo).
                        */}
                        <span className={`status-dot ${status.toLowerCase()}`}></span>
                        {status} - {especie}
                    </div>
                </div>

                <div className="info-section">
                    <span className="info-label">Last known location:</span>
                    <p className="info-value">{locacion}</p>
                </div>

                <div className="info-section">
                    <span className="info-label">First seen in:</span>
                    
                    {/* 6. MANEJO DE EVENTOS (onClick):
                       Al hacer clic en este párrafo, se ejecuta la función 'accion' 
                       que definimos en el Hook y pasamos por App.tsx.
                    */}
                    <p className="info-value clickable" onClick={accion}>
                        {/* 7. RENDERIZADO CONDICIONAL SIMPLE:
                            Si la carta está activa, muestra el dato real, si no, un mensaje. */}
                        {estado ? "S01E01 - Pilot" : primerEpisodio}
                    </p>
                </div>
            </div>
        </article>
    )
}

export default Card;