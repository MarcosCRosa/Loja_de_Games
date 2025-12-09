import { Produto } from './../entities/produto.entity';
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';

@Injectable()

export class ProdutoService {
    constructor (
        @InjectRepository(Produto)
        private ProdutoRepository: Repository<Produto>,
        
    ){}

    async findAll(): Promise<Produto[]>{
        return await this.ProdutoRepository.find()
    }

    async findById(id: number): Promise<Produto> {
        const produto = await this.ProdutoRepository.findOne({
            where:{id}
        });
        if(!produto){
            throw new HttpException(
                'Produto não encontrado',
                HttpStatus.NOT_FOUND
            )
        }
        return produto;
    }

    async create(produto:Produto):Promise<Produto>{
     const verificaProduto = await this.ProdutoRepository.findOne({
        where:{nome: produto.nome}
     });
    if (verificaProduto){
        throw new HttpException(
            'ja existe um produto com este nome',
            HttpStatus.BAD_REQUEST
        );
    }
    return await this.ProdutoRepository.save(produto);
}
   async findByNome(nome: string):Promise<Produto[]>{
    return await this.ProdutoRepository.find({
        where:{nome: ILike (`%${nome}%`)}
    }); 
   }

   async updateProduto(produto:Produto):Promise<Produto>{
    const buscarProduto = await this.findById(produto.id);

    if(!buscarProduto){
        throw new HttpException('Não existe um produto com esse id',HttpStatus.BAD_REQUEST);
    }

    return await this.ProdutoRepository.save(produto);
   }

   async deleteProduto(id:number):Promise<DeleteResult>{
    const buscarId = await this.findById(id)

    if(!buscarId){
        throw new HttpException('O id do produto não foi encontrado',HttpStatus.BAD_REQUEST)
    }

    return await this.ProdutoRepository.delete(id)
   }
}