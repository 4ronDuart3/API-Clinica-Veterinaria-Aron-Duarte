import { Injectable, NotFoundException } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import {Dueños} from "src/dto/CreateDueñoDto";

@Injectable()
export class DueñosService {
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
        return data.dueños;
    }

    getById(id: number) {
        const data = this.leerDb();

        const dueño = data.dueños.find((p: any) => p.id === id);

        if (!dueño) {
            throw new NotFoundException(`Dueño con ID ${id} no encontrado`);
        }

        return dueño;
    }

    create(nuevoDueño: Dueños) {
        const data = this.leerDb();

        const lastId =
        data.dueños.length > 0
        ? Math.max(...data.dueños.map((p) => p.id))
        : 0;

    const newDueño = {
        id: lastId + 1,
        nombre: nuevoDueño.nombre,
        telefono: nuevoDueño.telefono,
        mascota: nuevoDueño.mascota,
    };

    data.dueños.push(newDueño);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newDueño;
    }

    updateDueño(id: number, dueñoActualizado: Dueños) {
        const data = this.leerDb();

        const index = data.dueños.findIndex((p) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Dueño con ID ${id} no encontrado`);
        }

        const producActualizado = {
            ...data.dueños[index],
            ...dueñoActualizado,
            id,
        };

        data.dueños[index] = producActualizado;

        this.guardarDb(data);

        return producActualizado;
    }

    deleteDueño(id: number) {
        const data = this.leerDb();

        const index = data.dueños.findIndex((p) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Dueño con ID ${id} eliminado`);
        }

        const dueñoEliminado = data.dueños[index];

        data.dueños.splice(index, 1);

        this.guardarDb(data);

        return dueñoEliminado;
    }
}