import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {MascotasService} from './mascotas.service';
import {Mascotas} from 'src/dto/CreateMascotaDto';

@Controller('Mascotas')
export class MascotasController {
    constructor(private readonly mascotasService: MascotasService) {}

    @Get()
    getAll() {
        return this.mascotasService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.mascotasService.getById(+id);
    }

    @Post()
    create(@Body() nuevaMascota: Mascotas) {
        return this.mascotasService.create(nuevaMascota);
    }

    @Put(':id')
    updateMascota(@Param('id') id: string, @Body() mascotaActualizada: Mascotas) {
        return this.mascotasService.updateMascota(+id, mascotaActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.mascotasService.deleteMascota(+id);
    }
}