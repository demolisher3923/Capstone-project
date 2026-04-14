import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import type { CreateOrderRequest, Order } from '../../models/order.models';
import type { PagedRequest, PagedResult } from '../../models/pagination.models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private readonly http: HttpClient) {}

  placeOrder(request: CreateOrderRequest) {
    return this.http.post<Order>(`${environment.apiUrl}/orders`, request);
  }

  getMyOrders(request: PagedRequest) {
    const params = this.toParams(request);
    return this.http.get<PagedResult<Order>>(`${environment.apiUrl}/orders/my`, { params });
  }

  getAllOrders(request: PagedRequest) {
    const params = this.toParams(request);
    return this.http.get<PagedResult<Order>>(`${environment.apiUrl}/orders`, { params });
  }

  private toParams(request: PagedRequest): HttpParams {
    let params = new HttpParams()
      .set('pageNumber', request.pageNumber)
      .set('pageSize', request.pageSize);

    if (request.searchTerm) {
      params = params.set('searchTerm', request.searchTerm);
    }
    if (request.sortBy) {
      params = params.set('sortBy', request.sortBy);
    }
    if (request.sortDirection) {
      params = params.set('sortDirection', request.sortDirection);
    }

    return params;
  }
}
