import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard implements OnInit {
  private readonly http = inject(HttpClient);
  ngOnInit(): void {
    // Petición de prueba: no añadimos cabeceras aquí; lo hará authInterceptor
    this.http.get('http://localhost:3000/tasks').subscribe({
      next: (tareas) => console.log('Tareas recibidas desde NestJS:', tareas),
      error: (err) => console.error('Error al obtener tareas:', err)
    });
  }
}