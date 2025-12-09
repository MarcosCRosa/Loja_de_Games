import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Produto } from "./entities/produto.entity";
import { ProdutoService } from "./services/produto.service";
import { ProdutoController } from "./Controllers/produto.controller";

@Module({
    imports: [TypeOrmModule.forFeature([Produto])],
    providers:[ProdutoService],
    controllers:[ProdutoController],
    exports:[ProdutoService],
})


export class ProdutoModule{

}