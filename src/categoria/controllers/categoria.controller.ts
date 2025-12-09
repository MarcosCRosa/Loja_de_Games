    import { Categoria } from '../entities/categoria.entity';
    import { CategoriaService } from './../services/categoria.service';
    import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
    import { DeleteResult } from 'typeorm';

    @Controller('/categoria')

    export class CategoriaController {
        constructor(private readonly CategoriaService:CategoriaService){}

        @Get()
        @HttpCode(HttpStatus.OK)
        findAll():Promise<Categoria[]> {
            return this.CategoriaService.findAll()
        }
        @Get('/:id')
        @HttpCode(HttpStatus.OK)
        findById(@Param('id',ParseIntPipe) id: number):Promise<Categoria>{
        return this.CategoriaService.findById(id)
        }

        @Get('/idade/:idade')
        @HttpCode(HttpStatus.OK)
        findbyidade(@Param('idade',ParseIntPipe) idade: number):Promise<Categoria[]>{
        return this.CategoriaService.findByidade(idade);
        }

        @Put()
        @HttpCode(HttpStatus.ACCEPTED)
        updateCategoria(@Body()Categoria:Categoria):Promise<Categoria> {
        return this.CategoriaService.updateCategoria(Categoria);
        }
        
        @Delete('/:id')
        @HttpCode(HttpStatus.NO_CONTENT)
        delete(@Param('id') id:number):Promise<DeleteResult>{
            return this.CategoriaService.deleteCategoria(id);
        }

        @Post()
        @HttpCode(HttpStatus.CREATED)
        createCategoria(@Body()Categoria:Categoria):Promise<Categoria> {
            return this.CategoriaService.create(Categoria)
        }
    }
