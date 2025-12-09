import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './../entities/categoria.entity';
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';


@Injectable()

export class CategoriaService{
    constructor(
        @InjectRepository(Categoria)
        private CategoriaRepository: Repository<Categoria>,
    ){}

    async findAll(): Promise<Categoria[]> {
       return await this.CategoriaRepository.find()
    }

    async findById(id:number):Promise<Categoria>{
       const categoria = await this.CategoriaRepository.findOne({
        where:{id}
       });
       if(!categoria){
        throw new
        HttpException
         ('Não existe uma categoria com esse ID',
        HttpStatus.BAD_REQUEST);

       }
       return categoria;
    }
    
    async create(categoria:Categoria):Promise<Categoria> {
       const verificarCategoria = await this.CategoriaRepository.findOne({
        where:{nome:categoria.nome}
       });
       if(verificarCategoria){
        throw new HttpException('Ja existe uma Categoria com este nome',HttpStatus.BAD_REQUEST);
       }
       return await this.CategoriaRepository.save(categoria);
    }

    async findByidade(idade:number):Promise<Categoria[]> {
        return await this.CategoriaRepository.find(
            {where: {idade:idade}}
        )
    }

    async updateCategoria(categoria:Categoria):Promise<Categoria> {
         const BuscarCategoria = await this.CategoriaRepository.findOne({
            where:{id:categoria.id}
         });

         if(!BuscarCategoria){
            throw new HttpException('Id: da categoria não encontrada',HttpStatus.BAD_REQUEST)
         }

         return await this.CategoriaRepository.save(categoria)
    }

    async deleteCategoria(id:number):Promise<DeleteResult> {
       await this.findById(id);
       return await this.CategoriaRepository.delete(id);
    }
}