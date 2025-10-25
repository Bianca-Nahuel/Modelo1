import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarea } from '../models/tarea';


@Injectable({
  providedIn: 'root'
})
export class TareasService {
  http = inject(HttpClient)
  baseUrl = `http://localhost:3000/tasks`
  
  getTareas():Observable<Tarea[]>{
    return this.http.get<Tarea[]>(this.baseUrl)
  }

  postTarea(tarea:Partial<Tarea>):Observable<Tarea>{
    return this.http.post<Tarea>(this.baseUrl,tarea)
  }

  updateTarea(tarea:Tarea):Observable<Tarea>{
    let url = this.baseUrl + '/' + tarea.id
    return this.http.put<Tarea>(url,tarea)
  }

}
