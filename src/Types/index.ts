/**
 * 1. RE-EXPORTACIÓN NOMBRADA:
 * Aquí estás diciendo: "Toma el tipo 'Character' que está en el archivo 
 * vecino (./character) y expónlo hacia afuera".
 */
export type { Character } from "./character";

/**
 * 2. VENTAJAS DE USAR 'export type':
 * - Rendimiento: Le avisas al compilador que solo estás exportando una "forma" 
 * (un tipo) y no código ejecutable de JavaScript. Esto hace que el paquete 
 * final sea un poquito más ligero.
 * - Claridad: Ayuda a otros programadores a saber que 'Character' no es una 
 * función o una clase, sino una Interface de TypeScript.
 */