import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {DueñosService} from './dueños.service';
import {Dueños} from 'src/dto/CreateDueñoDto';

@Controller('duenos')
export class DueñosController {
    constructor(private readonly dueñosService: DueñosService) {}

    @Get()
    getAll() {
        return this.dueñosService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.dueñosService.getById(+id);
    }

    @Post()
    create(@Body() nuevoDueño: Dueños) {
        return this.dueñosService.create(nuevoDueño);
    }

    @Put(':id')
    updateDueño(@Param('id') id: string, @Body() dueñoActualizado: Dueños) {
        return this.dueñosService.updateDueño(+id, dueñoActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.dueñosService.deleteDueño(+id);
    }  
}