import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MenuService } from '../../../core/services/menu.service';
import type { MenuItem } from '../../../models/menu.models';

@Component({
  selector: 'app-admin-menu',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './admin-menu.component.html',
  styleUrl: './admin-menu.component.scss'
})
export class AdminMenuComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly displayedColumns = ['name', 'category', 'price', 'stockQuantity', 'actions'];
  readonly form = this.fb.group({
    id: [''],
    name: ['', Validators.required],
    description: ['', Validators.required],
    category: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ['']
  });

  items: MenuItem[] = [];
  totalCount = 0;
  pageNumber = 1;
  pageSize = 5;
  searchTerm = '';
  sortBy = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';

  constructor(
    private readonly menuService: MenuService,
    private readonly snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.menuService
      .getMenu({
        pageNumber: this.pageNumber,
        pageSize: this.pageSize,
        searchTerm: this.searchTerm,
        sortBy: this.sortBy,
        sortDirection: this.sortDirection
      })
      .subscribe((result) => {
        this.items = result.items;
        this.totalCount = result.totalCount;
      });
  }

  search(term: string): void {
    this.searchTerm = term;
    this.pageNumber = 1;
    this.loadItems();
  }

  sort(sort: Sort): void {
    this.sortBy = sort.active;
    this.sortDirection = (sort.direction || 'asc') as 'asc' | 'desc';
    this.loadItems();
  }

  paginate(event: PageEvent): void {
    this.pageNumber = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadItems();
  }

  edit(item: MenuItem): void {
    this.form.patchValue(item);
  }

  reset(): void {
    this.form.reset({
      id: '',
      name: '',
      description: '',
      category: '',
      price: 0,
      stockQuantity: 0,
      imageUrl: ''
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    const request = {
      name: payload.name!,
      description: payload.description!,
      category: payload.category!,
      price: Number(payload.price),
      stockQuantity: Number(payload.stockQuantity),
      imageUrl: payload.imageUrl || undefined
    };

    const action$ = payload.id
      ? this.menuService.update(payload.id, request)
      : this.menuService.create(request);

    action$.subscribe({
      next: () => {
        this.snackBar.open(payload.id ? 'Menu item updated' : 'Menu item created', 'Close', { duration: 2000 });
        this.reset();
        this.loadItems();
      },
      error: (error) => this.snackBar.open(error.error?.message ?? 'Save failed', 'Close', { duration: 2500 })
    });
  }

  delete(id: string): void {
    this.menuService.delete(id).subscribe({
      next: () => {
        this.snackBar.open('Menu item deleted', 'Close', { duration: 2000 });
        this.loadItems();
      },
      error: (error) => this.snackBar.open(error.error?.message ?? 'Delete failed', 'Close', { duration: 2500 })
    });
  }
}
