import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './produto/entities/produto.entity';
import { ProdutoModule } from './produto/produto.module';
import { ProdutoController } from './produto/Controllers/produto.controller';

@Module({
  imports: [
   TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'db_loja_de_games',
    entities: [Produto],
    synchronize: true,
   }),
   ProdutoModule
  ],
  controllers: [ProdutoController],
  providers: [],
})
export class AppModule {}
