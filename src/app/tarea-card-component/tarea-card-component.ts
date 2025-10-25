import { Component, input, output } from '@angular/core';
import { Tarea } from '../models/tarea';

@Component({
  selector: 'app-tarea-card-component',
  imports: [],
  templateUrl: './tarea-card-component.html',
  styleUrl: './tarea-card-component.css'
})
export class TareaCardComponent {
   tarea = input.required<Tarea>()
   statusChange = output<Tarea>()

   onClick(){
    this.statusChange.emit(this.tarea())
   }

}
