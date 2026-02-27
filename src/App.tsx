// 1. IMPORTACIONES: Traemos las herramientas necesarias
import './App.css' 
import { Title, Card } from "./components" // Componentes reutilizables (UI)
import { useCharacter } from './hooks/useCharacter' // Custom Hook (Lógica de la API)

function App() {
  /** * 2. CONSUMO DE DATOS: 
   * Usamos el Custom Hook para obtener:
   * - characters: La lista de personajes (el estado con los datos).
   * - toggleDetails: La función para cambiar el estado de una carta (abrir/cerrar detalles).
   */
  const { characters, toggleDetails } = useCharacter()

  return (
    // 3. CONTENEDOR PRINCIPAL: Define el área total de la aplicación
    <div className="app-container">
      
      {/* 4. TÍTULO: Componente estático que recibe un 'prop' (texto) */}
      <Title texto="DWA2 PARCIAL 1" />

      {/* 5. SECCIÓN DE CONTENIDO (MAIN): 
          Aquí suele aplicarse el fondo oscuro o estilos generales de la sección de datos */}
      <main className="cards-section">
        
        {/* 6. EL GRID (RESEÑABLE): 
            Este div es clave para el diseño RESPONSIVO. 
            Seguramente en tu CSS, 'characters-grid' usa Flexbox o CSS Grid 
            para acomodar las cartas según el tamaño de la pantalla. */}
        <div className="characters-grid">
          
          {/* 7. RENDERIZADO DINÁMICO (.map):
              Recorremos el arreglo de personajes que viene de la API. 
              Por cada objeto 'c', creamos un componente <Card /> */}
          {characters.map((c) => (
            <Card 
              // 'key' es obligatorio en React para identificar cada elemento de la lista
              key={c.id}
              
              // PASO DE PROPS: Enviamos la información de la API al componente visual
              nombre={c.nombre}      
              imagen={c.imagen}      
              status={c.status}      
              especie={c.especie}    
              locacion={c.locacion}  

              /**
               * 8. LÓGICA CONDICIONAL: 
               * Si 'showDetails' es verdadero, muestra el episodio. 
               * Si es falso, muestra un mensaje de invitación.
               */
              primerEpisodio={c.showDetails ? "S01E01 - Pilot" : "Click to see more"}
              
              // Estado booleano para saber si la carta está "expandida" o no
              estado={c.showDetails}

              /**
               * 9. EVENTO DE INTERACCIÓN:
               * Al hacer clic, ejecutamos toggleDetails pasando el ID del personaje.
               * Esto es lo que permite que cada carta se maneje de forma independiente.
               */
              accion={() => toggleDetails(c.id)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App