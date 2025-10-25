import { Component, inject } from '@angular/core';
import { TareaCardComponent } from "../tarea-card-component/tarea-card-component";
import { Tarea } from '../models/tarea';
import { toSignal } from '@angular/core/rxjs-interop';
import { TareasService } from '../services/tareas-service';

@Component({
  selector: 'app-tareas-component',
  imports: [TareaCardComponent],
  templateUrl: './tareas-component.html',
  styleUrl: './tareas-component.css'
})
export class TareasComponent {
  service = inject(TareasService)
  tareas = toSignal(this.service.getTareas())

  updateTask(tarea:Tarea){
    tarea.completed = !tarea.completed
    this.service.updateTarea(tarea).subscribe()
    
  }
}
