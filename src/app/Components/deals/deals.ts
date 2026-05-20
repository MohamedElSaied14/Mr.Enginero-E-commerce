import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { WishlistService } from '../../services/wishlist.service';
import { IProduct } from '../../Models/iproduct';
import { CalcPipe } from '../../pipes/calc-pipe-pipe';

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule, RouterLink, CalcPipe],
  template: `
    <div class="deals-page">
      <!-- Banner -->
      <div class="deals-banner">
        <div class="deals-banner-content">
          <span class="deals-badge">🔥 LIMITED TIME</span>
          <h1 class="deals-headline">Hot Deals</h1>
          <p class="deals-sub">Up to 30% off on selected tech — Today only!</p>
          <div class="countdown-row">
            <div class="cd-box"><span class="cd-num">{{timeLeft.h}}</span><span class="cd-label">HRS</span></div>
            <span class="cd-sep">:</span>
            <div class="cd-box"><span class="cd-num">{{timeLeft.m}}</span><span class="cd-label">MIN</span></div>
            <span class="cd-sep">:</span>
            <div class="cd-box"><span class="cd-num">{{timeLeft.s}}</span><span class="cd-label">SEC</span></div>
          </div>
        </div>
      </div>

      <!-- Products on Deal -->
      <div class="container py-5">
        <h3 class="deals-section-title mb-4">Today's Picks</h3>
        <div class="deals-grid">
          @for (item of dealsWithDiscount; track item.product.id) {
            <div class="deal-card">
              <div class="deal-badge">-{{item.discount}}%</div>
              <button class="deal-wish-btn" (click)="wishlist.toggle(item.product)"
                [class.wishlisted]="wishlist.isWishlisted(item.product.id)">
                {{wishlist.isWishlisted(item.product.id) ? '❤️' : '♡'}}
              </button>
              <div class="deal-img-wrap">
                <img [src]="item.product.imgUrl" [alt]="item.product.name" class="deal-img" />
              </div>
              <div class="deal-body">
                <span class="deal-cat">{{getCatName(item.product.categoryId)}}</span>
                <h6 class="deal-name">{{item.product.name}}</h6>
                <div class="deal-prices">
                  <span class="deal-old">{{item.product.price | calc}}</span>
                  <span class="deal-new">{{getDiscounted(item.product.price, item.discount) | calc}}</span>
                </div>
                <p class="deal-save text-success small">You save: {{getSavings(item.product.price, item.discount) | calc}}</p>
                <a class="btn deal-btn" [routerLink]="['/product', item.product.id]">Get Deal →</a>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .deals-banner {
      background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
      color: white; padding: 4rem 1rem; text-align: center; position: relative; overflow: hidden;
    }
    .deals-banner::before {
      content: ''; position: absolute; inset: 0;
      background: radial-gradient(circle at 30% 50%, rgba(255,80,80,0.15) 0%, transparent 60%),
                  radial-gradient(circle at 70% 50%, rgba(80,80,255,0.1) 0%, transparent 60%);
    }
    .deals-banner-content { position: relative; z-index: 1; }
    .deals-badge { background: #ff4757; color: white; padding: 4px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; letter-spacing: 2px; }
    .deals-headline { font-size: 3.5rem; font-weight: 900; letter-spacing: -1px; margin: 1rem 0 0.5rem; text-transform: uppercase; }
    .deals-sub { opacity: 0.8; margin-bottom: 2rem; }
    .countdown-row { display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .cd-box { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; padding: 0.75rem 1.25rem; text-align: center; min-width: 70px; }
    .cd-num { display: block; font-size: 2rem; font-weight: 900; line-height: 1; }
    .cd-label { font-size: 0.65rem; letter-spacing: 2px; opacity: 0.7; }
    .cd-sep { font-size: 2rem; font-weight: 900; opacity: 0.5; }

    .deals-section-title { font-family: 'Georgia', serif; font-size: 1.6rem; }

    .deals-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; }
    .deal-card { position: relative; background: white; border: 1px solid #e8d8cc; border-radius: 12px; overflow: hidden; transition: transform 0.3s, box-shadow 0.3s; }
    .deal-card:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,0,0,0.15); }
    body.dark-theme .deal-card { background: #1a1a2e; border-color: #2a2a3e; color: #e8e8f0; }

    .deal-badge { position: absolute; top: 12px; left: 12px; z-index: 2; background: #ff4757; color: white; border-radius: 20px; padding: 3px 10px; font-size: 0.75rem; font-weight: 700; }
    .deal-wish-btn { position: absolute; top: 10px; right: 10px; z-index: 2; background: rgba(255,255,255,0.9); border: none; border-radius: 50%; width: 32px; height: 32px; font-size: 1rem; cursor: pointer; transition: all 0.2s; }
    .deal-wish-btn.wishlisted { background: #ffe0e3; }
    .deal-wish-btn:hover { transform: scale(1.15); }

    .deal-img-wrap { height: 200px; overflow: hidden; }
    .deal-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
    .deal-card:hover .deal-img { transform: scale(1.06); }
    .deal-body { padding: 1rem; }
    .deal-cat { font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase; color: #9e8878; }
    .deal-name { font-weight: 700; font-size: 1rem; margin: 4px 0; }
    .deal-prices { display: flex; align-items: center; gap: 0.75rem; margin: 4px 0; }
    .deal-old { color: #999; text-decoration: line-through; font-size: 0.9rem; }
    .deal-new { color: #ff4757; font-weight: 800; font-size: 1.15rem; }
    .deal-btn { display: block; background: linear-gradient(90deg, #ff4757, #c0392b); color: white!important; border: none; border-radius: 6px; padding: 8px; font-size: 0.8rem; letter-spacing: 1px; text-align: center; text-decoration: none!important; width: 100%; transition: opacity 0.3s; }
    .deal-btn:hover { opacity: 0.85; color: white!important; }
  `]
})
export class DealsComponent implements OnInit {
  timeLeft = { h: '04', m: '23', s: '59' };
  private _interval?: any;

  dealsWithDiscount: { product: IProduct; discount: number }[] = [];

  catNames: Record<number, string> = { 0: 'All', 1: 'Electronics', 2: 'Laptops', 3: 'GPU', 4: 'CPU' };

  constructor(private productSvc: ProductService, public wishlist: WishlistService) {}

  ngOnInit(): void {
    // Assign random discounts to "new" products
    const all = this.productSvc.getAll();
    const withDiscount = [10, 15, 20, 25, 30];
    this.dealsWithDiscount = all
      .filter(p => p.isNew)
      .map((p, i) => ({ product: p, discount: withDiscount[i % withDiscount.length] }));

    // Countdown timer
    let remaining = 4 * 3600 + 23 * 60 + 59;
    this._interval = setInterval(() => {
      if (remaining <= 0) { clearInterval(this._interval); return; }
      remaining--;
      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;
      this.timeLeft = {
        h: h.toString().padStart(2, '0'),
        m: m.toString().padStart(2, '0'),
        s: s.toString().padStart(2, '0')
      };
    }, 1000);
  }

  ngOnDestroy(): void { clearInterval(this._interval); }

  getCatName(id: number): string { return this.catNames[id] ?? 'Other'; }

  getDiscounted(price: number, disc: number): number {
    return Math.round(price * (1 - disc / 100));
  }

  getSavings(price: number, disc: number): number {
    return price - this.getDiscounted(price, disc);
  }
}
