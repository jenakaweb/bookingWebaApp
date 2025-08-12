import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { compareValue, hashValue } from "../../utils/bcrypt";
import { Integration } from "./integration.entity";
import { Event } from "./event.entity";
import { Availability } from "./availability.entity";
import { Meeting } from "./meeting.entity";


@Entity({name :"user"})
export class User {
   @PrimaryGeneratedColumn("uuid")
   id:string;

    @Column({nullable: false})
   name:string

    @Column({nullable: false, unique: true})
   username:string;

    @Column({nullable: false, unique: true})
    email:string;

    @Column({nullable: false})
    password:string;

    @Column({default: false})
    imageUrl:string;

    @OneToMany(() => Event, (event) => event.user, {
        cascade: true,
    })
    events: Event[];

    @OneToMany(() => Integration, (integration) => integration.user,{
        cascade: true,
    })
    integrations: Integration[];

    @OneToOne(() => Availability, (availability) => availability.user)
    @JoinColumn()
    availability: Availability;

    @OneToMany(() => Meeting, (meeting) => meeting.user, {
        cascade: true,
    })
    meetings: Meeting[];

    @CreateDateColumn()
        createdAt: Date;
    
    @UpdateDateColumn()
        updatedAt: Date;

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        if (this.password) {
          this.password = await hashValue(this.password);    }
    }

    async comparePassword(candidatePassword: string): Promise<boolean> {
        return await compareValue(candidatePassword, this.password);
    }

omitPassword(): Omit<User, 'password'> {
        const { password, ...userWithoutPassword } = this;
        return userWithoutPassword as Omit<User, 'password'>;
    }
}