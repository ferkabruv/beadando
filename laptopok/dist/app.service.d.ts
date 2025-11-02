import mysql from 'mysql2/promise';
export interface Laptop {
    id: number;
    model: string;
    manufacturer: string;
    cpu: string;
    ram_gb: number;
    storage_gb: number;
    has_gpu: boolean;
    release_date: string;
    description: string;
}
export declare class AppService {
    db: mysql.Pool;
    getLaptops(): Promise<Laptop[]>;
    getLaptopById(id: number): Promise<Laptop>;
    addLaptop(model: string, manufacturer: string, cpu: string, ram_gb: number, storage_gb: number, has_gpu: boolean, release_date?: string, description?: string): Promise<void>;
    deleteLaptop(id: number): Promise<void>;
    toggleGpu(id: number): Promise<void>;
    updateLaptop(id: number, model: string, manufacturer: string, cpu: string, ram_gb: number, storage_gb: number, has_gpu: boolean, release_date?: string, description?: string): Promise<void>;
}
