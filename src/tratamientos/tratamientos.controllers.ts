import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {TratamientosService} from './tratamientos.service';
import {Tratamientos} from 'src/dto/CreateTratamientosDto';

@Controller('tratamientos')
export class TratamientosController {
    constructor(private readonly tratamientosService: TratamientosService) {}

    @Get()
    getAll() {
        return this.tratamientosService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.tratamientosService.getById(+id);
    }

    @Post()
    create(@Body() nuevoTratamiento: Tratamientos) {
        return this.tratamientosService.create(nuevoTratamiento);
    }

    @Put(':id')
    updateTratamiento(@Param('id') id: string, @Body() tratamientoActualizado: Tratamientos) {
        return this.tratamientosService.updateTratamiento(+id, tratamientoActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.tratamientosService.deleteTratamiento(+id);
    }
}