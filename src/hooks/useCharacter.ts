import { useEffect, useState } from 'react'
import type { Character } from "../Types" // IMPORTANTE: Define la forma de tus datos

export const useCharacter = () => {
    // 2. EL ESTADO (useState): 
    // Es el almacén donde guardamos los personajes. 
    // Inicializa con un arreglo vacío [] para que el .map() no truene al cargar.
    const [characters, setCharacters] = useState<Character[]>([])

    // 3. LA PETICIÓN ASÍNCRONA (async/await):
    const traerPersonajes = async () => {
        try {
            // Fetch: Hace la llamada a la nube.
            const respuesta = await fetch("https://rickandmortyapi.com/api/character")
            // .json(): Convierte la respuesta cruda en un objeto de JS que podamos leer.
            const datos = await respuesta.json()

            /**
             * 4. EL "LIMPIADOR" O MAPEO DE DATOS:
             * La API te da mucha info que no necesitas. Aquí "formateas" el objeto 
             * para que coincida exactamente con lo que tus componentes Card esperan.
             */
            const listadoReal = datos.results.map((c: any) => ({
                id: c.id,
                nombre: c.name,
                status: c.status,
                especie: c.species,
                imagen: c.image,
                // Nota: La API manda un objeto en 'location', aquí extraemos solo el texto.
                locacion: c.location.name, 
                // Añadimos una propiedad extra que NO viene en la API para nuestra lógica de UI.
                showDetails: false 
            }))

            // Guardamos la lista ya limpia en nuestro estado.
            setCharacters(listadoReal)
        } catch (error) {
            // Manejo de errores: Fundamental por si se cae el internet o la API falla.
            console.error("Error al viajar por el multiverso:", error)
        }
    }

    /**
     * 5. EL DISPARADOR (useEffect):
     * El arreglo vacío [] al final significa: "Ejecuta esto solo UNA VEZ, 
     * en cuanto el componente se monte en la pantalla".
     */
    useEffect(() => {
        traerPersonajes()
    }, [])

    /**
     * 6. LÓGICA DE ACTUALIZACIÓN (Inmutabilidad):
     * Esta función cambia el estado de un solo personaje sin afectar a los demás.
     * Usamos el operador spread (...c) para copiar los datos y solo cambiar 'showDetails'.
     */
    const toggleDetails = (id: number) => {
        setCharacters(prev => 
            prev.map(c => c.id === id ? { ...c, showDetails: !c.showDetails } : c)
        )
    }

    // 7. EXPORTACIÓN: Exponemos solo lo que el componente App necesita.
    return {
        characters,
        toggleDetails
    }
}

// npm create vite nombre
// react typescript