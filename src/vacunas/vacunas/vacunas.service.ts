import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { Vacunas } from 'src/dto/CreateVacunasDto';

@Injectable()
export class VacunasService {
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
        return data.vacunas;
    }

    getById(id: number) {
        const data = this.leerDb();

        const vacuna = data.vacunas.find((p: any) => p.id === id);

        if (!vacuna) {
            throw new NotFoundException(`Vacuna con ID ${id} no encontrada`);
        }

        return vacuna;
    }

    create(nuevaVacuna: Vacunas) {
        const data = this.leerDb();

        const lastId =
        data.vacunas.length > 0
        ? Math.max(...data.vacunas.map((p) => p.id))
        : 0;

    const newVacuna = {
        id: lastId + 1,
        mascotaId: nuevaVacuna.mascotaId,
        fecha: nuevaVacuna.fecha,
        nombreVacuna: nuevaVacuna.nombreVacuna,
        proximaDosis: nuevaVacuna.proximaDosis,
    };

    data.vacunas.push(newVacuna);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newVacuna;
    }

    updateVacuna(id: number, vacunaActualizada: Vacunas) {
        const data = this.leerDb();

        const index = data.vacunas.findIndex((p: any) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Vacuna con ID ${id} no encontrada`);
        }

        const producActualizada = {
            ...data.vacunas[index],
            ...vacunaActualizada,
            id,
        };

        data.vacunas[index] = producActualizada;

        this.guardarDb(data); 

        return producActualizada;
    }

    deleteVacuna(id: number) {
        const data = this.leerDb();

        const index = data.vacunas.findIndex((p: any) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Vacuna con ID ${id} no encontrada`);
        }

        const vacunaEliminada = data.vacunas[index]

        data.vacunas.splice(index, 1);

        this.guardarDb(data); // Guardamos los cambios en el archivo

        return vacunaEliminada;
    }
}