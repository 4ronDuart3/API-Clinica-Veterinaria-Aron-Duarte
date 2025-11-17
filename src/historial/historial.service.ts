import { Injectable, NotFoundException } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import { Historial } from "src/dto/createHistorialDto";

@Injectable()
export class HistorialService {
  private dbPath = path.join("src/db/db.json");

    private leerDb() {
        const data = fs.readFileSync(this.dbPath, "utf-8");
        return JSON.parse(data);
    }

    private guardarDb(db: any) {
        fs.writeFileSync(this.dbPath, JSON.stringify(db, null, 2));
    }

    getAll() {
        const data = this.leerDb();
        return data.historiales;
    }

    getById(id: number) {
        const data = this.leerDb();

        const historial = data.historiales.find((h: any) => h.id === id);

        if (!historial) {
            throw new NotFoundException(`Historial con ID ${id} no encontrado`);
        }   

        return historial;
    }

    create(nuevoHistorial: Historial) {
        const data = this.leerDb();

        const lastId =
        data.historiales.length > 0
        ? Math.max(...data.historiales.map((h) => h.id))
        : 0;

    const newHistorial = {
        id: lastId + 1,
        visitas:[{
            fecha: nuevoHistorial.visitas,
            motivo: nuevoHistorial.visitas,
            Diagnostico: nuevoHistorial.visitas,
            tratamiento: nuevoHistorial.visitas,
            costoTotal: nuevoHistorial.visitas
        }]
    };
        
    data.historiales.push(newHistorial);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newHistorial;
    }

    updateHistorial(id: number, historialActualizado: Historial) {
        const data = this.leerDb();

        const index = data.historiales.findIndex((h) => h.id === id);

        if (index === -1) {
            throw new NotFoundException(`Historial con ID ${id} no encontrado`);
        }

        const historialUpd = {
            ...data.historiales[index],
            ...historialActualizado,
            id,
        };

        data.historiales[index] = historialUpd;

        this.guardarDb(data);

        return historialUpd;
    }   

    deleteHistorial(id: number) {
        const data = this.leerDb();

        const index = data.historiales.findIndex((h) => h.id === id);

        if (index === -1) {
            throw new NotFoundException(`Historial con ID ${id} no encontrado`);
        }

        const deletedHistorial = data.historiales.splice[index];

        data.historiales.splice(index, 1);

        this.guardarDb(data);

        return deletedHistorial;
    }
}