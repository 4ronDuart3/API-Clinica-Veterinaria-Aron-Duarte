import { Diagnosticos } from "./CreateDiagnosticoDto";
import { Tratamientos } from "./CreateTratamientosDto";

export class Historial {
    mascotaId: number
    dueñoId: number
    visitas: number
    fecha: string
    motivo: string
    diagnostico: Diagnosticos
    tratamiento: Tratamientos
    costoTotal: number
}