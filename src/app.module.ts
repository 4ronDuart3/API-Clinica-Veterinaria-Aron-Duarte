import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MascotasService } from './mascotas/mascotas.service'
import { MascotasController } from './mascotas/mascotas.controller';
import { DueñosService } from './dueños/dueños.service';
import { DueñosController } from './dueños/dueños.controller';
import { TurnosService } from './turnos/turnos.service';
import { TurnosController } from './turnos/turnos.controller';
import { TratamientosService } from './tratamientos/tratamientos.service';
import { TratamientosController } from './tratamientos/tratamientos.controllers';
import { VacunasService} from './vacunas/vacunas/vacunas.service';
import { VacunasController } from './vacunas/vacunas/vacunas.controller';
import { DiagnosticoService } from './diagnosticos/diagnostico/diagnostico.service';
import { DiagnosticoController } from './diagnosticos/diagnostico/diagnostico.controller';

@Module({
  imports: [],
  controllers: [AppController, MascotasController, DueñosController, TurnosController, TratamientosController, VacunasController, DiagnosticoController],
  providers: [AppService, MascotasService, DueñosService, TurnosService, TratamientosService, VacunasService, DiagnosticoService],
})
export class AppModule {}