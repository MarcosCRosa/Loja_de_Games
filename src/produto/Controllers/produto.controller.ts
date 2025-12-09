import { Produto } from '../entities/produto.entity';
import { ProdutoService } from './../services/produto.service';
import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put, Delete } from "@nestjs/common";
import { DeleteResult } from 'typeorm';

@Controller('/produto')

export class ProdutoController{
    constructor(private readonly produtoService: ProdutoService){}
   
    @Get()
    @HttpCode(HttpStatus.OK)
    findAll():Promise<Produto[]>{
        return this.produtoService.findAll()
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id',ParseIntPipe)id:number):Promise<Produto> {
       return this.produtoService.findById(id);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body()produto: Produto):Promise<Produto>{
        return this.produtoService.create(produto);
    }

    @Put()
    @HttpCode(HttpStatus.ACCEPTED)
    update(@Body()produto:Produto): Promise<Produto> {
        return this.produtoService.updateProduto(produto);
    }
    
    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id',ParseIntPipe )id:number):Promise<DeleteResult> {
    return this.produtoService.deleteProduto(id);
    }

    @Get('/nome/:nome')
    @HttpCode(HttpStatus.OK)
    findByNome(@Param('nome')nome:string):Promise<Produto[]> {
      return this.produtoService.findByNome(nome)
    }
}