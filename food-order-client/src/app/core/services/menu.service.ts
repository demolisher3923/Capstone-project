import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import type { MenuItem, MenuItemRequest } from '../../models/menu.models';
import type { PagedRequest, PagedResult } from '../../models/pagination.models';

@Injectable({ providedIn: 'root' })
export class MenuService {
  constructor(private readonly http: HttpClient) {}

  getMenu(request: PagedRequest) {
    const params = this.buildPagedParams(request);
    return this.http.get<PagedResult<MenuItem>>(`${environment.apiUrl}/menu`, { params });
  }

  create(item: MenuItemRequest) {
    return this.http.post<MenuItem>(`${environment.apiUrl}/menu`, item);
  }

  update(id: string, item: MenuItemRequest) {
    return this.http.put<MenuItem>(`${environment.apiUrl}/menu/${id}`, item);
  }

  delete(id: string) {
    return this.http.delete<void>(`${environment.apiUrl}/menu/${id}`);
  }

  private buildPagedParams(request: PagedRequest): HttpParams {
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
