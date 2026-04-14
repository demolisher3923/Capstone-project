import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import type { MenuItem } from '../../../models/menu.models';
import { MenuFilterService } from '../../../shared/services/menu-filter.service';

@Component({
  selector: 'app-menu-grid',
  standalone: true,
  imports: [CurrencyPipe, MatCardModule, MatButtonModule],
  templateUrl: './menu-grid.component.html',
  styleUrl: './menu-grid.component.scss'
})
export class MenuGridComponent implements OnInit, OnDestroy, OnChanges {
  @Input() items: MenuItem[] = [];
  @Output() addToCart = new EventEmitter<{ menuItemId: string; quantity: number }>();

  filteredItems: MenuItem[] = [];
  quantities: Record<string, number> = {};
  private currentSearchTerm = '';
  private readonly subscriptions = new Subscription();

  constructor(private readonly filterService: MenuFilterService) {}

  ngOnInit(): void {
    this.filteredItems = [...this.items];
    this.subscriptions.add(
      this.filterService.searchTerm$.subscribe((term) => {
        this.currentSearchTerm = term;
        this.applyFilter(term);
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items']) {
      this.items.forEach((item) => {
        if (!this.quantities[item.id]) {
          this.quantities[item.id] = 1;
        }
      });
      this.applyFilter(this.currentSearchTerm);
    }
  }

  increase(item: MenuItem): void {
    const current = this.quantities[item.id] ?? 1;
    this.quantities[item.id] = Math.min(item.stockQuantity, current + 1);
  }

  decrease(item: MenuItem): void {
    const current = this.quantities[item.id] ?? 1;
    this.quantities[item.id] = Math.max(1, current - 1);
  }

  getQuantity(itemId: string): number {
    return this.quantities[itemId] ?? 1;
  }

  addItem(item: MenuItem): void {
    this.addToCart.emit({
      menuItemId: item.id,
      quantity: this.getQuantity(item.id)
    });
  }

  private applyFilter(term: string): void {
    const normalized = term.toLowerCase();
    this.filteredItems = this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized)
    );
  }
}
