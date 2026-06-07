import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('cars')
export class Car {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string; // Toyota Corolla

    @Column()
    brand: string; // Toyota

    @Column()
    model: string; // X

    @Column()
    year: number; // 2024

    @Column('decimal', {
        precision: 12,
        scale: 2,
    })
    price: number;

    @Column()
    color: string;

    @Column()
    fuelType: string; // Petrol, Diesel, Hybrid, Electric

    @Column()
    transmission: string; // Manual, Automatic

    @Column()
    engineCapacity: string; // 1500cc

    @Column()
    mileage: number; // km driven

    @Column()
    seatCapacity: number;

    @Column({
        default: true,
    })
    isAvailable: boolean;

    @Column({
        nullable: true,
    })
    image: string; // single image path

    @Column({
        type: 'text',
        nullable: true,
    })
    description: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}