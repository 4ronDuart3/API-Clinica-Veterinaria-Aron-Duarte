import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {HistorialService} from './historial.service';
import {Historial} from 'src/dto/createHistorialDto';

@Controller('historial')
export class HistorialController {
    constructor(private readonly historialService: HistorialService) {}

    @Get()
    getAll() {
        return this.historialService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.historialService.getById(+id);
    }

    @Post()
    create(@Body() nuevoHistorial: Historial) {
        return this.historialService.create(nuevoHistorial);
    }

    @Put(':id')
    updateHistorial(@Param('id') id: string, @Body() historialActualizado: Historial) {
        return this.historialService.updateHistorial(+id, historialActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.historialService.deleteHistorial(+id);
    }
}