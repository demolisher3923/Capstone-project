import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <p>FoodNest Intern Project | Angular 21 + .NET API</p>
    </footer>
  `,
  styleUrl: './footer.component.scss'
})
export class FooterComponent {}
