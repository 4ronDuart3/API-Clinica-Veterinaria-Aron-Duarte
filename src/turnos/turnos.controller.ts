import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {TurnosService} from './turnos.service';
import {Turnos} from 'src/dto/CreateTurnosDto';

@Controller('Turnos')
export class TurnosController {
    constructor(private readonly turnosService: TurnosService) {}

    @Get()
    getAll() {
        return this.turnosService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.turnosService.getById(+id);
    }

    @Post()
    create(@Body() nuevoTurno: Turnos) {
        return this.turnosService.create(nuevoTurno);
    }

    @Put(':id')
    updateTurno(@Param('id') id: string, @Body() turnoActualizado: Turnos) {
        return this.turnosService.updateTurno(+id, turnoActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.turnosService.deleteTurno(+id);
    }
}