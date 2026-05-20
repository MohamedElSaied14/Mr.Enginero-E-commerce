import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../services/wishlist.service';
import { CalcPipe } from '../../pipes/calc-pipe-pipe';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink, CalcPipe],
  template: `
    <div class="wishlist-page container py-5">
      <div class="wish-header text-center mb-5">
        <span class="wish-icon">♡</span>
        <h2 class="wish-title">My Wishlist</h2>
        <p class="text-muted">{{wishlist.count()}} saved item(s)</p>
      </div>

      @if (!wishlist.hasItems()) {
        <div class="empty-wish text-center py-5">
          <div class="empty-icon">🛒</div>
          <h4 class="mt-3">Your wishlist is empty</h4>
          <p class="text-muted">Save items you love and come back to them anytime.</p>
          <a class="btn wish-shop-btn mt-3" routerLink="/shop">Browse Products</a>
        </div>
      }

      @if (wishlist.hasItems()) {
        <div class="wish-grid">
          @for (p of wishlist.items(); track p.id) {
            <div class="wish-card">
              <button class="remove-btn" (click)="wishlist.remove(p.id)" title="Remove">✕</button>
              <div class="wish-img-wrap">
                <img [src]="p.imgUrl" [alt]="p.name" class="wish-img" />
                @if (p.quantity === 0) {
                  <div class="sold-overlay">SOLD OUT</div>
                }
              </div>
              <div class="wish-body">
                <h6 class="wish-name">{{p.name}}</h6>
                <p class="wish-price">{{p.price | calc}}</p>
                <p class="wish-desc text-muted small">{{p.description.slice(0,60)}}...</p>
                <a class="btn wish-detail-btn" [routerLink]="['/product', p.id]">View Details</a>
              </div>
            </div>
          }
        </div>
        <div class="text-center mt-4">
          <button class="btn btn-outline-danger btn-sm" (click)="wishlist.clear()">Clear Wishlist</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .wishlist-page { max-width: 1100px; margin: auto; }
    .wish-icon { font-size: 2.5rem; display: block; color: #e8b4b8; }
    .wish-title { font-family: 'Georgia', serif; font-size: 2rem; letter-spacing: 1px; }
    .empty-icon { font-size: 4rem; }
    .wish-shop-btn { background:#3B2F2F;color:white;border-radius:0;padding:10px 30px;letter-spacing:2px;font-size:0.8rem;text-transform:uppercase; }
    .wish-shop-btn:hover { background:#c0394a;color:white; }
    .wish-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.5rem; }
    .wish-card { position:relative;border:1px solid #e8d8cc;border-radius:10px;overflow:hidden;background:white;transition:transform 0.3s,box-shadow 0.3s; }
    .wish-card:hover { transform:translateY(-4px);box-shadow:0 12px 30px rgba(0,0,0,0.12); }
    body.dark-theme .wish-card { background:#1a1a2e;border-color:#2a2a3e; }
    body.dark-theme .wish-name { color:#e8e8f0; }
    .remove-btn { position:absolute;top:8px;right:8px;z-index:2;background:rgba(255,255,255,0.9);border:none;border-radius:50%;width:28px;height:28px;cursor:pointer;font-size:0.75rem;color:#666;transition:all 0.2s; }
    .remove-btn:hover { background:#ff4757;color:white; }
    .wish-img-wrap { position:relative;height:180px;overflow:hidden; }
    .wish-img { width:100%;height:100%;object-fit:cover;transition:transform 0.4s; }
    .wish-card:hover .wish-img { transform:scale(1.05); }
    .sold-overlay { position:absolute;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;letter-spacing:2px; }
    .wish-body { padding:1rem; }
    .wish-name { font-weight:600;margin-bottom:4px; }
    .wish-price { color:#c0394a;font-weight:700;margin-bottom:4px; }
    .wish-detail-btn { display:block;background:transparent;border:1px solid #9e8878;color:#9e8878!important;border-radius:0;font-size:0.72rem;letter-spacing:2px;text-transform:uppercase;text-align:center;padding:7px 0;width:100%;text-decoration:none!important;transition:all 0.3s; }
    .wish-detail-btn:hover { background:#3B2F2F;border-color:#3B2F2F;color:white!important; }
  `]
})
export class WishlistComponent {
  constructor(public wishlist: WishlistService) {}
}
