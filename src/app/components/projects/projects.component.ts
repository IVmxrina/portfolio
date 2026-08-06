import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-projects',
  imports: [CarouselModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  items = ["Proyecto supermercado", "Home Lab", "ERP", "eCommerce", "Otro proyecto"];

}
