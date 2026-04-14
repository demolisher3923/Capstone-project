import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MenuFilterService } from '../../../shared/services/menu-filter.service';

@Component({
  selector: 'app-menu-filter',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './menu-filter.component.html',
  styleUrl: './menu-filter.component.scss'
})
export class MenuFilterComponent {
  searchTerm = '';

  constructor(private readonly menuFilterService: MenuFilterService) {}

  updateFilter() {
    this.menuFilterService.setSearchTerm(this.searchTerm);
  }
}
