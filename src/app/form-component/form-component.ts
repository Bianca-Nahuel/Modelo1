import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarea } from '../models/tarea';
import { TareasService } from '../services/tareas-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './form-component.html',
  styleUrl: './form-component.css'
})
export class FormComponent {
  fb = inject(FormBuilder)
  service = inject(TareasService)
  router = inject(Router)

  group = this.fb.nonNullable.group(
    {
      title: ["",[Validators.required,Validators.minLength(3)]],
      description:["",Validators.required]
    }
  )

  getDesc(){
    return this.group.controls.description
  }

  getTitle(){
    return this.group.controls.title
  }

  sumbit(){
    let values = this.group.value
    let tarea:Partial<Tarea> = {
      title: values.title,
      description: values.description,
      completed: false
    }

    this.service.postTarea(tarea).subscribe({
      next: (obj) => { this.router.navigate([""])}
    }
      
    )
  }



}
