import { IsNotEmpty } from "class-validator";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name:"tb_produto"})

export class Produto {
    @PrimaryGeneratedColumn()
    id: number
     
    @IsNotEmpty()
    @Column({length:100,nullable:false})
    nome: string
    
    @IsNotEmpty()
    @Column({type: 'decimal',precision:10,scale:2,nullable:false})
    preco: number;

    @IsNotEmpty()   
    @Column({default: 0})
    quantidade: number;

    @UpdateDateColumn({name: "data"})
    data: Date;

    @ManyToOne(()=>Categoria,categoria => categoria.produtos,{nullable:true,cascade:true})
    @JoinColumn({name:"categoria_id"})
    categoria: Categoria;
    
}