"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
let AppController = class AppController {
    appService;
    constructor(appService) {
        this.appService = appService;
    }
    async getLaptops() {
        const laptops = await this.appService.getLaptops();
        return {
            laptops,
            title: 'Laptopok listája',
        };
    }
    async addLaptop(body) {
        const hasGpu = body.has_gpu === 'on' ? true : false;
        await this.appService.addLaptop(body.model, body.manufacturer, body.cpu, Number(body.ram_gb), Number(body.storage_gb), hasGpu, body.release_date, body.description);
    }
    async deleteLaptop(id) {
        await this.appService.deleteLaptop(id);
    }
    async toggleGpu(id) {
        await this.appService.toggleGpu(id);
        return { ok: true };
    }
    async editLaptopForm(id) {
        const laptop = await this.appService.getLaptopById(id);
        return { laptop, title: 'Laptop módosítása' };
    }
    async updateLaptop(body) {
        const hasGpu = body.has_gpu === 'on' ? true : false;
        await this.appService.updateLaptop(body.id, body.model, body.manufacturer, body.cpu, Number(body.ram_gb), Number(body.storage_gb), hasGpu, body.release_date, body.description);
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Render)('index'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getLaptops", null);
__decorate([
    (0, common_1.Post)('/add-laptop'),
    (0, common_1.Redirect)('/'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "addLaptop", null);
__decorate([
    (0, common_1.Post)('/delete-laptop'),
    (0, common_1.Redirect)('/'),
    __param(0, (0, common_1.Body)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "deleteLaptop", null);
__decorate([
    (0, common_1.Post)('/toggle-gpu/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "toggleGpu", null);
__decorate([
    (0, common_1.Post)('/edit-laptop'),
    (0, common_1.Render)('edit'),
    __param(0, (0, common_1.Body)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "editLaptopForm", null);
__decorate([
    (0, common_1.Post)('/update-laptop'),
    (0, common_1.Redirect)('/'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "updateLaptop", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [app_service_1.AppService])
], AppController);
//# sourceMappingURL=app.controller.js.map