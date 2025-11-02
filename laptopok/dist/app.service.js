"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
const promise_1 = __importDefault(require("mysql2/promise"));
let AppService = class AppService {
    db = promise_1.default.createPool({
        host: process.env.DB_HOST ?? 'localhost',
        user: process.env.DB_USER ?? 'root',
        password: process.env.DB_PASSWORD ?? '',
        database: process.env.DB_DATABASE ?? 'laptops_db',
    });
    async getLaptops() {
        const [result] = await this.db.query('SELECT * FROM laptops');
        return result;
    }
    async getLaptopById(id) {
        const [rows] = await this.db.query('SELECT * FROM laptops WHERE id=?', [id]);
        return rows[0];
    }
    async addLaptop(model, manufacturer, cpu, ram_gb, storage_gb, has_gpu, release_date, description) {
        await this.db.query(`INSERT INTO laptops 
      (model, manufacturer, cpu, ram_gb, storage_gb, has_gpu, release_date, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [model, manufacturer, cpu, ram_gb, storage_gb, has_gpu ? 1 : 0, release_date, description]);
    }
    async deleteLaptop(id) {
        await this.db.query('DELETE FROM laptops WHERE id=?', [id]);
    }
    async toggleGpu(id) {
        await this.db.query('UPDATE laptops SET has_gpu = NOT has_gpu WHERE id=?', [id]);
    }
    async updateLaptop(id, model, manufacturer, cpu, ram_gb, storage_gb, has_gpu, release_date, description) {
        await this.db.query(`UPDATE laptops 
       SET model=?, manufacturer=?, cpu=?, ram_gb=?, storage_gb=?, 
           has_gpu=?, release_date=?, description=?
       WHERE id=?`, [
            model,
            manufacturer,
            cpu,
            ram_gb,
            storage_gb,
            has_gpu ? 1 : 0,
            release_date,
            description,
            id,
        ]);
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);
//# sourceMappingURL=app.service.js.map