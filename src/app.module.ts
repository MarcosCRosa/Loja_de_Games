import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './produto/entities/produto.entity';
import { ProdutoModule } from './produto/produto.module';
import { ProdutoController } from './produto/controllers/produto.controller';
import { Categoria } from './categoria/entities/categoria.entity';

@Module({
  imports: [
   TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'db_loja_de_games',
    entities: [Produto,Categoria],
    synchronize: true,
   }),
   ProdutoModule
  ],
  controllers: [ProdutoController],
  providers: [],
})
export class AppModule {}
