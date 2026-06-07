import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarsModule } from './cars/cars.module';

@Module({
  imports: [TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'crud_nest',
  autoLoadEntities: true,
  synchronize: true,
}), CarsModule,],
  controllers: [],
  providers: [],
})
export class AppModule {}
