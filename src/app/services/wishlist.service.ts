import { Injectable, signal, computed } from '@angular/core';
import { IProduct } from '../Models/iproduct';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private _items = signal<IProduct[]>([]);

  items    = this._items.asReadonly();
  count    = computed(() => this._items().length);
  hasItems = computed(() => this._items().length > 0);

  isWishlisted(productId: number): boolean {
    return this._items().some(p => p.id === productId);
  }

  toggle(product: IProduct): void {
    if (this.isWishlisted(product.id)) {
      this.remove(product.id);
    } else {
      this.add(product);
    }
  }

  add(product: IProduct): void {
    if (!this.isWishlisted(product.id)) {
      this._items.update(list => [...list, product]);
    }
  }

  remove(productId: number): void {
    this._items.update(list => list.filter(p => p.id !== productId));
  }

  clear(): void {
    this._items.set([]);
  }
}
