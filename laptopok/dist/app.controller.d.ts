import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getLaptops(): Promise<{
        laptops: import("./app.service").Laptop[];
        title: string;
    }>;
    addLaptop(body: {
        model: string;
        manufacturer: string;
        cpu: string;
        ram_gb: number;
        storage_gb: number;
        has_gpu?: string;
        release_date?: string;
        description?: string;
    }): Promise<void>;
    deleteLaptop(id: number): Promise<void>;
    toggleGpu(id: number): Promise<{
        ok: boolean;
    }>;
    editLaptopForm(id: number): Promise<{
        laptop: import("./app.service").Laptop;
        title: string;
    }>;
    updateLaptop(body: {
        id: number;
        model: string;
        manufacturer: string;
        cpu: string;
        ram_gb: number;
        storage_gb: number;
        has_gpu?: string;
        release_date?: string;
        description?: string;
    }): Promise<void>;
}
