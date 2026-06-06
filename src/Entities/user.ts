import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({"name":"User"})
export class User extends BaseEntity{
    @PrimaryGeneratedColumn({name:"id"})
    id:any

    @Column({name:"name",type:"varchar", length:255 , nullable:true})
    name:any

    @Column({name:"email",type:"varchar",length:255 , nullable:true})
    email:any

    @Column({name:"password",type:"varchar",length:255,nullable:true})
    password:any
}

export default User