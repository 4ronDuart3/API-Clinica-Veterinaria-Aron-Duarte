import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MascotasService } from './mascotas/mascotas.service'
import { MascotasController } from './mascotas/mascotas.controller';
import { DueñosService } from './dueños/dueños.service';
import { DueñosController } from './dueños/dueños.controller';

@Module({
  imports: [],
  controllers: [AppController, MascotasController, DueñosController],
  providers: [AppService, MascotasService, DueñosService],
})
export class AppModule {}