import { Injectable, signal } from '@angular/core';

export interface ProductImage {
  id: number;
  productId: number;
  url: string;
  alt: string;
  isPrimary: boolean;
}

// Mock API data — simulates a REST images endpoint
const MOCK_IMAGE_DB: ProductImage[] = [
  // Windows 10
  { id: 1,  productId: 1, url: 'https://images2.alphacoders.com/550/thumb-440-550405.webp', alt: 'Win10 Desktop', isPrimary: true },
  { id: 2,  productId: 1, url: 'https://c4.wallpaperflare.com/wallpaper/0/270/471/windows-10-background-wallpaper-preview.jpg', alt: 'Win10 UI', isPrimary: false },
  // Windows 11
  { id: 3,  productId: 2, url: 'https://images4.alphacoders.com/115/thumb-440-1152306.webp', alt: 'Win11 Hero', isPrimary: true },
  { id: 4,  productId: 2, url: 'https://c4.wallpaperflare.com/wallpaper/471/764/1019/windows-11-microsoft-windows-operating-systems-wallpaper-preview.jpg', alt: 'Win11 Dark', isPrimary: false },
  // RAM
  { id: 5,  productId: 3, url: 'https://c0.wallpaperflare.com/preview/115/85/121/chip-green-gold-circuit.jpg', alt: 'RAM Module', isPrimary: true },
  { id: 6,  productId: 3, url: 'https://c4.wallpaperflare.com/wallpaper/416/857/424/corsair-vengeance-ram-ddr4-memory-wallpaper-preview.jpg', alt: 'RAM RGB', isPrimary: false },
  // Dell XPS
  { id: 7,  productId: 4, url: 'https://c4.wallpaperflare.com/wallpaper/121/692/10/dell-spiderman-computer-laptop-wallpaper-preview.jpg', alt: 'Dell XPS Front', isPrimary: true },
  { id: 8,  productId: 4, url: 'https://c4.wallpaperflare.com/wallpaper/297/167/441/dell-laptop-computer-technology-wallpaper-preview.jpg', alt: 'Dell XPS Side', isPrimary: false },
  // Dell 5500
  { id: 9,  productId: 5, url: 'https://c4.wallpaperflare.com/wallpaper/943/89/96/4k-astronaut-dell-laptop-dragon-wallpaper-preview.jpg', alt: 'Dell 5500', isPrimary: true },
  // Mac
  { id: 10, productId: 6, url: 'https://c4.wallpaperflare.com/wallpaper/461/319/628/computer-computers-2560x1440-mac-os-x-lion-wallpaper-preview.jpg', alt: 'MacBook', isPrimary: true },
  // NVIDIA
  { id: 11, productId: 7, url: 'https://c4.wallpaperflare.com/wallpaper/885/625/125/computer-gigabyte-msi-gpus-wallpaper-preview.jpg', alt: 'Nvidia GPU', isPrimary: true },
  { id: 12, productId: 7, url: 'https://c4.wallpaperflare.com/wallpaper/716/220/817/rtx-3080-gpu-green-wallpaper-preview.jpg', alt: 'Nvidia RGB', isPrimary: false },
  // RTX
  { id: 13, productId: 8, url: 'https://c4.wallpaperflare.com/wallpaper/984/768/1003/rtx-nvidia-gpu-4090-hd-wallpaper-preview.jpg', alt: 'RTX 4090', isPrimary: true },
  { id: 14, productId: 8, url: 'https://c4.wallpaperflare.com/wallpaper/375/521/706/nvidia-geforce-rtx-3080-gpu-wallpaper-preview.jpg', alt: 'RTX Side', isPrimary: false },
  // iGame
  { id: 15, productId: 9, url: 'https://c4.wallpaperflare.com/wallpaper/3/582/363/nvidia-geforce-graphics-card-gpus-wallpaper-preview.jpg', alt: 'iGame GPU', isPrimary: true },
  // Intel
  { id: 16, productId: 10, url: 'https://c4.wallpaperflare.com/wallpaper/634/394/413/cpu-computer-intel-wallpaper-preview.jpg', alt: 'Intel CPU', isPrimary: true },
  { id: 17, productId: 10, url: 'https://c4.wallpaperflare.com/wallpaper/738/167/804/intel-core-i9-processor-cpu-wallpaper-preview.jpg', alt: 'Intel i9', isPrimary: false },
  // AMD
  { id: 18, productId: 11, url: 'https://c4.wallpaperflare.com/wallpaper/731/220/1023/amd-cpu-ryzen-threadripper-wallpaper-preview.jpg', alt: 'AMD Ryzen', isPrimary: true },
  // Intel i7
  { id: 19, productId: 12, url: 'https://c4.wallpaperflare.com/wallpaper/374/615/674/intel-firm-processor-cpu-wallpaper-preview.jpg', alt: 'Intel i7', isPrimary: true },
];

@Injectable({ providedIn: 'root' })
export class ImageApiService {
  private _images = signal<ProductImage[]>(MOCK_IMAGE_DB);
  private _loading = signal<boolean>(false);
  private _error   = signal<string | null>(null);

  loading = this._loading.asReadonly();
  error   = this._error.asReadonly();

  /** Simulate GET /api/images?productId=:id */
  async getImagesByProduct(productId: number): Promise<ProductImage[]> {
    this._loading.set(true);
    this._error.set(null);
    try {
      // Simulate network delay
      await this._delay(180);
      const result = this._images().filter(img => img.productId === productId);
      return result;
    } catch (e) {
      this._error.set('Failed to load images');
      return [];
    } finally {
      this._loading.set(false);
    }
  }

  /** Simulate GET /api/images/:id/primary */
  async getPrimaryImage(productId: number): Promise<ProductImage | null> {
    await this._delay(100);
    return this._images().find(img => img.productId === productId && img.isPrimary) ?? null;
  }

  /** Simulate POST /api/images */
  async addImage(img: Omit<ProductImage, 'id'>): Promise<ProductImage> {
    this._loading.set(true);
    await this._delay(250);
    const maxId = Math.max(0, ...this._images().map(i => i.id));
    const newImg: ProductImage = { ...img, id: maxId + 1 };
    this._images.update(list => [...list, newImg]);
    this._loading.set(false);
    return newImg;
  }

  /** Simulate DELETE /api/images/:id */
  async deleteImage(imageId: number): Promise<boolean> {
    this._loading.set(true);
    await this._delay(200);
    this._images.update(list => list.filter(i => i.id !== imageId));
    this._loading.set(false);
    return true;
  }

  /** Simulate PUT /api/images/:id/set-primary */
  async setPrimaryImage(productId: number, imageId: number): Promise<void> {
    await this._delay(150);
    this._images.update(list =>
      list.map(img =>
        img.productId === productId
          ? { ...img, isPrimary: img.id === imageId }
          : img
      )
    );
  }

  /** Get all images (for admin) */
  getAllImages(): ProductImage[] {
    return this._images();
  }

  private _delay(ms: number): Promise<void> {
    return new Promise(res => setTimeout(res, ms));
  }
}
