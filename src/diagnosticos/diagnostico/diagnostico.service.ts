import {Injectable, NotFoundException} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { Diagnosticos } from 'src/dto/CreateDiagnosticoDto';

@Injectable()
export class DiagnosticoService {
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
        return data.diagnosticos;
    }

    getById(id: number) {
        const data = this.leerDb();

        const diagnostico = data.diagnosticos.find((p: any) => p.id === id);

        if (!diagnostico) {
            throw new NotFoundException(`Diagnóstico con ID ${id} no encontrado`);
        }

        return diagnostico;
    }

    create(nuevoDiagnostico: Diagnosticos) {
        const data = this.leerDb();

        const lastId =
        data.diagnosticos.length > 0
        ? Math.max(...data.diagnosticos.map((p) => p.id))
        : 0;

    const newDiagnostico = {
        id: lastId + 1,
        mascotaId: nuevoDiagnostico.mascotaId,
        fecha: nuevoDiagnostico.fecha,
        descripcion: nuevoDiagnostico.descripcion,
    };

    data.diagnosticos.push(newDiagnostico);
    this.guardarDb(data); // Guardamos los cambios en el archivo

    return newDiagnostico;
    }

    updateDiagnostico(id: number, diagnosticoActualizado: Diagnosticos) {
        const data = this.leerDb();

        const index = data.diagnosticos.findIndex((p: any) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Diagnóstico con ID ${id} no encontrado`);
        }

        const producActualizada = {
            ...data.diagnosticos[index],
            ...diagnosticoActualizado,
            id,
        };

        data.diagnosticos[index] = producActualizada;

        this.guardarDb(data);

        return producActualizada;
    }

    deleteDiagnostico(id: number) {
        const data = this.leerDb();

        const index = data.diagnosticos.findIndex((p: any) => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Diagnóstico con ID ${id} no encontrado`);
        }

        const diagnosticoEliminado = data.diagnosticos[index]

        data.diagnosticos.splice(index, 1);

        this.guardarDb(data);

        return diagnosticoEliminado;
    }
}
