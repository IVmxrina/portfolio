import { Component, ViewEncapsulation } from '@angular/core'; // 1. Asegúrate de importar ViewEncapsulation
import { CarouselModule } from 'primeng/carousel';
import { TabsModule } from 'primeng/tabs';
import { Proyecto } from '../../models/proyecto';

@Component({
  selector: 'app-projects',
  imports: [CarouselModule, TabsModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  encapsulation: ViewEncapsulation.None // 2. Agrega esta línea exacta
})
export class ProjectsComponent {
  proyectos: Proyecto[] = [
    { name: "Proyecto supermercado", value: 1 },
    { name: "Home Lab", value: 2 },
    { name: "ERP", value: 3 },
    { name: "eCommerce", value: 4 },
    { name: "Otro proyecto", value: 5 }
  ];
}
