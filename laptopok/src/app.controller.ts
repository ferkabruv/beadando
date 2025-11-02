import { Controller, Get, Post, Render, Body, Redirect, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  async getLaptops() {
    const laptops = await this.appService.getLaptops();
    return {
      laptops,
      title: 'Laptopok listája',
    };
  }

  @Post('/add-laptop')
  @Redirect('/')
  async addLaptop(
    @Body()
    body: {
      model: string;
      manufacturer: string;
      cpu: string;
      ram_gb: number;
      storage_gb: number;
      has_gpu?: string;
      release_date?: string;
      description?: string;
    },
  ) {
    const hasGpu = body.has_gpu === 'on' ? true : false;

    await this.appService.addLaptop(
      body.model,
      body.manufacturer,
      body.cpu,
      Number(body.ram_gb),
      Number(body.storage_gb),
      hasGpu,
      body.release_date,
      body.description,
    );
  }

  @Post('/delete-laptop')
  @Redirect('/')
  async deleteLaptop(@Body('id') id: number) {
    await this.appService.deleteLaptop(id);
  }

  @Post('/toggle-gpu/:id')
  async toggleGpu(@Param('id') id: number) {
    await this.appService.toggleGpu(id);
    return { ok: true };
  }

  @Post('/edit-laptop')
  @Render('edit')
  async editLaptopForm(@Body('id') id: number) {
    const laptop = await this.appService.getLaptopById(id);
    return { laptop, title: 'Laptop módosítása' };
  }

  @Post('/update-laptop')
  @Redirect('/')
  async updateLaptop(
    @Body()
    body: {
      id: number;
      model: string;
      manufacturer: string;
      cpu: string;
      ram_gb: number;
      storage_gb: number;
      has_gpu?: string;
      release_date?: string;
      description?: string;
    },
  ) {
    const hasGpu = body.has_gpu === 'on' ? true : false;

    await this.appService.updateLaptop(
      body.id,
      body.model,
      body.manufacturer,
      body.cpu,
      Number(body.ram_gb),
      Number(body.storage_gb),
      hasGpu,
      body.release_date,
      body.description,
    );
  }
}
