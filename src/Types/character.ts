/**
 * 1. DEFINICIÓN DEL MODELO DE DATOS (Interface):
 * Este archivo sirve como la "fuente de verdad". 
 * Define qué propiedades existen y de qué tipo son.
 */
export interface Character {
    // 2. TIPADO ESTÁTICO:
    // 'number' para identificadores únicos (IDs).
    id: number;
    
    // 'string' para todo lo que sea texto o URLs (la imagen es una URL de texto).
    nombre: string;
    status: string;
    especie: string;
    imagen: string;
    locacion: string;

    /** * 3. ESTADO DE INTERFAZ (UI state):
     * 'boolean' solo acepta true o false.
     * Esta propiedad es especial porque NO viene de la API original, 
     * tú la inventaste para controlar si la carta muestra o no el detalle.
     */
    showDetails: boolean;
}