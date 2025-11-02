import { Injectable } from '@nestjs/common';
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

@Injectable()
export class AppService {
  db = mysql.createPool({
    host: process.env.DB_HOST ?? 'localhost',
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE ?? 'laptops_db',
  });

  async getLaptops(): Promise<Laptop[]> {
    const [result] = await this.db.query('SELECT * FROM laptops');
    return result as Laptop[];
  }

  async getLaptopById(id: number): Promise<Laptop> {
    const [rows] = await this.db.query('SELECT * FROM laptops WHERE id=?', [id]);
    return (rows as Laptop[])[0];
  }

  async addLaptop(
    model: string,
    manufacturer: string,
    cpu: string,
    ram_gb: number,
    storage_gb: number,
    has_gpu: boolean,
    release_date?: string,
    description?: string,
  ): Promise<void> {
    await this.db.query(
      `INSERT INTO laptops 
      (model, manufacturer, cpu, ram_gb, storage_gb, has_gpu, release_date, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [model, manufacturer, cpu, ram_gb, storage_gb, has_gpu ? 1 : 0, release_date, description],
    );
  }

  async deleteLaptop(id: number): Promise<void> {
    await this.db.query('DELETE FROM laptops WHERE id=?', [id]);
  }

  async toggleGpu(id: number): Promise<void> {
    await this.db.query('UPDATE laptops SET has_gpu = NOT has_gpu WHERE id=?', [id]);
  }

  async updateLaptop(
    id: number,
    model: string,
    manufacturer: string,
    cpu: string,
    ram_gb: number,
    storage_gb: number,
    has_gpu: boolean,
    release_date?: string,
    description?: string,
  ): Promise<void> {
    await this.db.query(
      `UPDATE laptops 
       SET model=?, manufacturer=?, cpu=?, ram_gb=?, storage_gb=?, 
           has_gpu=?, release_date=?, description=?
       WHERE id=?`,
      [
        model,
        manufacturer,
        cpu,
        ram_gb,
        storage_gb,
        has_gpu ? 1 : 0,
        release_date,
        description,
        id,
      ],
    );
  }
}
