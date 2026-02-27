/**
 * 1. RE-EXPORTACIÓN DEL HOOK:
 * Aquí estás exponiendo 'useCharacter'. Esto permite que en App.tsx 
 * la importación sea: import { useCharacter } from './hooks' 
 * en lugar de una ruta más larga y desordenada.
 */
export { useCharacter } from "./useCharacter";

/**
 * 2. VENTAJA PARA EL EXAMEN:
 * Si durante el examen decides crear otro Hook (por ejemplo, 'useFilter'),
 * solo tendrías que agregarlo aquí:
 * export { useFilter } from "./useFilter";
 * * Esto mantiene tu código organizado y demuestra al profesor que conoces 
 * estándares de arquitectura profesional (Clean Code).
 */