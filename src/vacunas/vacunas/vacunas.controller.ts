import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import { VacunasService } from './vacunas.service';
import { Vacunas } from 'src/dto/CreateVacunasDto';

@Controller('vacunas')
export class VacunasController {
    constructor(private readonly vacunasService: VacunasService) {}

    @Get()
    getAll() {
        return this.vacunasService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.vacunasService.getById(+id);
    }

    @Post()
    create(@Body() nuevaVacuna: Vacunas) {
        return this.vacunasService.create(nuevaVacuna);
    }

    @Put(':id')
    updateVacuna(@Param('id') id: string, @Body() vacunaActualizada: Vacunas) {
        return this.vacunasService.updateVacuna(+id, vacunaActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.vacunasService.deleteVacuna(+id);
    }
}