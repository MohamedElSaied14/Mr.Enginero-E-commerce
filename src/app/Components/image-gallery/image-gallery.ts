import { Component, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImageApiService, ProductImage } from '../../services/image-api.service';

@Component({
  selector: 'app-image-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="gallery-wrap">
      @if (loading()) {
        <div class="gallery-skeleton">
          <div class="skeleton-main"></div>
          <div class="skeleton-thumbs">
            <div class="skeleton-thumb"></div>
            <div class="skeleton-thumb"></div>
          </div>
        </div>
      }

      @if (!loading() && images().length > 0) {
        <!-- Main Image -->
        <div class="gallery-main" (click)="openLightbox()">
          <img [src]="activeImg()?.url" [alt]="activeImg()?.alt" class="gallery-main-img" />
          <div class="gallery-zoom-hint">🔍 Click to zoom</div>
        </div>

        <!-- Thumbnails -->
        @if (images().length > 1) {
          <div class="gallery-thumbs">
            @for (img of images(); track img.id) {
              <div class="gallery-thumb" [class.active]="img.id === activeImg()?.id"
                (click)="setActive(img)">
                <img [src]="img.url" [alt]="img.alt" />
              </div>
            }
          </div>
        }
      }

      <!-- Lightbox -->
      @if (lightboxOpen()) {
        <div class="lightbox-overlay" (click)="closeLightbox()">
          <div class="lightbox-content" (click)="$event.stopPropagation()">
            <button class="lightbox-close" (click)="closeLightbox()">✕</button>
            <button class="lightbox-prev" (click)="prevImg()" [disabled]="images().length <= 1">‹</button>
            <img [src]="activeImg()?.url" [alt]="activeImg()?.alt" class="lightbox-img" />
            <button class="lightbox-next" (click)="nextImg()" [disabled]="images().length <= 1">›</button>
            <p class="lightbox-caption">{{activeImg()?.alt}}</p>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .gallery-wrap { width: 100%; }

    /* Skeleton */
    .gallery-skeleton { animation: pulse 1.5s infinite; }
    .skeleton-main { height: 320px; background: #e0e0e0; border-radius: 8px; margin-bottom: 8px; }
    .skeleton-thumbs { display: flex; gap: 8px; }
    .skeleton-thumb { width: 70px; height: 70px; background: #e0e0e0; border-radius: 6px; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

    /* Main Image */
    .gallery-main { position: relative; cursor: zoom-in; border-radius: 8px; overflow: hidden; height: 320px; background: #f8f4f0; }
    .gallery-main-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
    .gallery-main:hover .gallery-main-img { transform: scale(1.04); }
    .gallery-zoom-hint { position: absolute; bottom: 10px; right: 10px; background: rgba(0,0,0,0.55); color: white; font-size: 0.7rem; padding: 3px 8px; border-radius: 20px; opacity: 0; transition: opacity 0.3s; }
    .gallery-main:hover .gallery-zoom-hint { opacity: 1; }

    /* Thumbnails */
    .gallery-thumbs { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
    .gallery-thumb { width: 70px; height: 70px; border-radius: 6px; overflow: hidden; cursor: pointer; border: 2px solid transparent; transition: border-color 0.2s; }
    .gallery-thumb.active, .gallery-thumb:hover { border-color: #c0394a; }
    .gallery-thumb img { width: 100%; height: 100%; object-fit: cover; }

    /* Lightbox */
    .lightbox-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.88); z-index: 9999; display: flex; align-items: center; justify-content: center; animation: fadeIn 0.2s; }
    @keyframes fadeIn { from{opacity:0} to{opacity:1} }
    .lightbox-content { position: relative; max-width: 90vw; max-height: 90vh; display: flex; flex-direction: column; align-items: center; }
    .lightbox-img { max-width: 80vw; max-height: 75vh; object-fit: contain; border-radius: 4px; }
    .lightbox-close { position: absolute; top: -40px; right: 0; background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }
    .lightbox-prev, .lightbox-next { position: fixed; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.15); border: none; color: white; font-size: 2.5rem; padding: 0.5rem 1rem; cursor: pointer; border-radius: 4px; transition: background 0.2s; }
    .lightbox-prev { left: 16px; }
    .lightbox-next { right: 16px; }
    .lightbox-prev:hover, .lightbox-next:hover { background: rgba(255,255,255,0.3); }
    .lightbox-prev:disabled, .lightbox-next:disabled { opacity: 0.3; cursor: default; }
    .lightbox-caption { color: rgba(255,255,255,0.7); font-size: 0.85rem; margin-top: 12px; }
  `]
})
export class ImageGalleryComponent implements OnInit {
  @Input() productId!: number;

  images      = signal<ProductImage[]>([]);
  activeImg   = signal<ProductImage | null>(null);
  loading     = signal(true);
  lightboxOpen = signal(false);

  constructor(private imgApi: ImageApiService) {}

  async ngOnInit(): Promise<void> {
    const imgs = await this.imgApi.getImagesByProduct(this.productId);
    this.images.set(imgs);
    const primary = imgs.find(i => i.isPrimary) ?? imgs[0] ?? null;
    this.activeImg.set(primary);
    this.loading.set(false);
  }

  setActive(img: ProductImage): void { this.activeImg.set(img); }

  openLightbox():  void { this.lightboxOpen.set(true); }
  closeLightbox(): void { this.lightboxOpen.set(false); }

  nextImg(): void {
    const imgs = this.images();
    const idx  = imgs.findIndex(i => i.id === this.activeImg()?.id);
    this.activeImg.set(imgs[(idx + 1) % imgs.length]);
  }

  prevImg(): void {
    const imgs = this.images();
    const idx  = imgs.findIndex(i => i.id === this.activeImg()?.id);
    this.activeImg.set(imgs[(idx - 1 + imgs.length) % imgs.length]);
  }
}
