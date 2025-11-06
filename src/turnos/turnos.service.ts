import {Injectable, NotFoundException} from '@nestjs/common';
import e from 'express';
import * as fs from 'fs';
import * as path from 'path';
import {Turnos} from 'src/dto/CreateTurnosDto';

@Injectable()
export class TurnosService {
    private dbPath = path.join('src/db/db.json');

    private leerDb(){
        const data = fs.readFileSync(this.dbPath, 'utf-8');
        return JSON.parse(data);
    }

    private guardarDb(db: any) {
        fs.writeFileSync(this.dbPath, JSON.stringify(db, null, 2));
    }

    getAll() {
        const data = this.leerDb();
        return data.turnos;
    }

    getById(id: number) {
        const data = this.leerDb();

        const turno = data.turnos.find((p: any) => p.id === id);

        if (!turno) {
            throw new NotFoundException(`Turno con ID ${id} no encontrado`);
        }

        return turno;
    }

    create(nuevoTurno: Turnos) {
        const data = this.leerDb();

        const lastId =
        data.turnos.length > 0
        ? Math.max(...data.turnos.map((p) => p.id))
        : 0;

    const newTurno = {
        id: lastId + 1,
        mascotaId: nuevoTurno.mascotaId,
        fecha: nuevoTurno.fecha,
        motivo: nuevoTurno.motivo,
        estado: nuevoTurno.estado,
    };

    data.turnos.push(newTurno);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newTurno;
    }

    updateTurno(id: number, turnoActualizado: Turnos) {
        const data = this.leerDb();

        const index = data.turnos.findIndex((p: any) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Turno con ID ${id} no encontrado`);
        }

        const updatedTurno = {
            ...data.turnos[index],
            ...turnoActualizado,
            id,
        };

        data.turnos[index] = updatedTurno;

        this.guardarDb(data); 

        return updatedTurno;
    }

    deleteTurno(id: number) {
        const data = this.leerDb();

        const index = data.turnos.findIndex((p: any) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Turno con ID ${id} no encontrado`);
        }

        const deletedTurno = data.turnos[index]

        data.turnos.splice(index, 1);

        this.guardarDb(data);

        return deletedTurno;
    }   
}