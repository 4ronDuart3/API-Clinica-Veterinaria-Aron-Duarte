import {Injectable, NotFoundException} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import {Mascotas} from 'src/dto/CreateMascotaDto';

@Injectable()
export class MascotasService {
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
        return data.mascotas;
    }

    getById(id: number) {
        const data = this.leerDb();

        const mascota = data.mascotas.find((p: any) => p.id === id);

        if (!mascota) {
            throw new NotFoundException(`Mascota con ID ${id} no encontrada`);
        }

        return mascota;
    }

    create(nuevaMascota: Mascotas) {
        const data = this.leerDb();

        const lastId =
        data.mascotas.length > 0
        ? Math.max(...data.mascotas.map((p) => p.id))
        : 0;
    
    const newMascota = {
        id: lastId + 1,
        especie: nuevaMascota.especie,
        nombre: nuevaMascota.nombre,
        raza: nuevaMascota.raza,
        dueño: nuevaMascota.dueño,
        edad: nuevaMascota.edad,
        vacunas: nuevaMascota.vacunas,
        dueñoId: nuevaMascota.dueñoId,
    };

    data.mascotas.push(newMascota);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newMascota;
    }

    updateMascota(id: number, mascotaActualizada: Mascotas) {
        const data = this.leerDb();

        const index = data.mascotas.findIndex((p) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Mascota con ID ${id} no encontrada`);
        }

        const producActualizada = {
            ...data.mascotas[index],
            ...mascotaActualizada,
            id,
        };

        data.mascotas[index] = producActualizada;

        this.guardarDb(data);

        return producActualizada;
    }

    deleteMascota(id: number) {
        const data = this.leerDb();

        const index = data.mascotas.findIndex((p) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Mascota con ID ${id} eliminada`);
        }

        const mascotaEliminada = data.mascotas[index]

        data.mascotas.splice(index, 1);

        this.guardarDb(data);

        return mascotaEliminada;
    }
}