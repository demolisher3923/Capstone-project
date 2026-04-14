import { Component, OnInit } from '@angular/core';
import { DatePipe, SlicePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { OrderService } from '../../../core/services/order.service';
import type { Order } from '../../../models/order.models';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [DatePipe, SlicePipe, MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatCardModule],
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.scss'
})
export class AdminOrdersComponent implements OnInit {
  readonly displayedColumns = ['id', 'status', 'totalAmount', 'deliveryAddress', 'createdAt'];
  orders: Order[] = [];

  totalCount = 0;
  pageNumber = 1;
  pageSize = 10;
  searchTerm = '';
  sortBy = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';

  constructor(private readonly orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService
      .getAllOrders({
        pageNumber: this.pageNumber,
        pageSize: this.pageSize,
        searchTerm: this.searchTerm,
        sortBy: this.sortBy,
        sortDirection: this.sortDirection
      })
      .subscribe((result) => {
        this.orders = result.items;
        this.totalCount = result.totalCount;
      });
  }

  search(term: string) {
    this.searchTerm = term;
    this.pageNumber = 1;
    this.loadOrders();
  }

  sort(sort: Sort): void {
    this.sortBy = sort.active;
    this.sortDirection = (sort.direction || 'asc') as 'asc' | 'desc';
    this.loadOrders();
  }

  paginate(event: PageEvent): void {
    this.pageNumber = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadOrders();
  }
}
