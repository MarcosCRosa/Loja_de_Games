import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './produto/entities/produto.entity';
import { ProdutoModule } from './produto/produto.module';
import { ProdutoController } from './produto/controllers/produto.controller';
import { Categoria } from './categoria/entities/categoria.entity';
import { CategoriaModule } from './categoria/categoria.module';
import { CategoriaController } from './categoria/controllers/categoria.controller';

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
   ProdutoModule,
   CategoriaModule
  ],
  controllers: [ProdutoController,CategoriaController],
  providers: [],
})
export class AppModule {}
