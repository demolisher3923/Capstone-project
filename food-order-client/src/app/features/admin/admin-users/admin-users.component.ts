import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { AdminService } from '../../../core/services/admin.service';
import type { UserSummary } from '../../../models/user.models';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [DatePipe, MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatCardModule],
  templateUrl: './admin-users.component.html',
  styleUrl: './admin-users.component.scss'
})
export class AdminUsersComponent implements OnInit {
  readonly displayedColumns = ['fullName', 'email', 'phoneNumber', 'role', 'createdAt'];
  users: UserSummary[] = [];

  totalCount = 0;
  pageNumber = 1;
  pageSize = 10;
  searchTerm = '';
  sortBy = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';

  constructor(private readonly adminService: AdminService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.adminService
      .getUsers({
        pageNumber: this.pageNumber,
        pageSize: this.pageSize,
        searchTerm: this.searchTerm,
        sortBy: this.sortBy,
        sortDirection: this.sortDirection
      })
      .subscribe((result) => {
        this.users = result.items;
        this.totalCount = result.totalCount;
      });
  }

  search(term: string) {
    this.searchTerm = term;
    this.pageNumber = 1;
    this.loadUsers();
  }

  sort(sort: Sort): void {
    this.sortBy = sort.active;
    this.sortDirection = (sort.direction || 'asc') as 'asc' | 'desc';
    this.loadUsers();
  }

  paginate(event: PageEvent): void {
    this.pageNumber = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }
}
