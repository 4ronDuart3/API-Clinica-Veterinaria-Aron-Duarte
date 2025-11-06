import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import { DiagnosticoService } from './diagnostico.service';
import { Diagnosticos } from 'src/dto/CreateDiagnosticoDto';

@Controller('diagnostico')
export class DiagnosticoController {
    constructor(private readonly diagnosticoService: DiagnosticoService) {}

    @Get()
    getAll() {
        return this.diagnosticoService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.diagnosticoService.getById(+id);
    }

    @Post()
    create(@Body() nuevoDiagnostico: Diagnosticos) {
        return this.diagnosticoService.create(nuevoDiagnostico);
    }

    @Put(':id')
    updateDiagnostico(@Param('id') id: string, @Body() diagnosticoActualizado: Diagnosticos) {
        return this.diagnosticoService.updateDiagnostico(+id, diagnosticoActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.diagnosticoService.deleteDiagnostico(+id);
    }
}