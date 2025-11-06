import { Injectable, NotFoundException } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import {Tratamientos} from 'src/dto/CreateTratamientosDto';

@Injectable()
export class TratamientosService {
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
        return data.tratamientos;
    }

    getById(id: number) {
        const data = this.leerDb();

        const tratamiento = data.tratamientos.find((p: any) => p.id === id);

        if (!tratamiento) {
            throw new NotFoundException(`Tratamiento con ID ${id} no encontrado`);
        }

        return tratamiento;
    }

    create(nuevoTratamiento: Tratamientos) {
        const data = this.leerDb();

        const lastId =
        data.tratamientos.length > 0
        ? Math.max(...data.tratamientos.map((p) => p.id))
        : 0;

    const newTratamiento = {
        id: lastId + 1,
        mascotaId: nuevoTratamiento.mascotaId,
        fecha: nuevoTratamiento.fecha,
        descripcion: nuevoTratamiento.descripcion,
        costo: nuevoTratamiento.costo,
    };

    data.tratamientos.push(newTratamiento);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newTratamiento;
    }

    updateTratamiento(id: number, tratamientoActualizado: Tratamientos) {
        const data = this.leerDb();

        const index = data.tratamientos.findIndex((p) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Tratamiento con ID ${id} no encontrado`);
        }

        const producActualizado = {
            ...data.tratamientos[index],
            ...tratamientoActualizado,
        };

        data.tratamientos[index] = producActualizado;

        this.guardarDb(data); // Guardamos los cambios en el archivo

        return producActualizado;
    }

    deleteTratamiento(id: number) {
        const data = this.leerDb();

        const index = data.tratamientos.findIndex((p) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Tratamiento con ID ${id} no encontrado`);
        }

        const tratamientoEliminado = data.tratamientos[index];

        data.tratamientos.splice(index, 1);

        this.guardarDb(data); // Guardamos los cambios en el archivo

        return tratamientoEliminado;
    }
}