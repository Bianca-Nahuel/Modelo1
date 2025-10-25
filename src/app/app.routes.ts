import { Routes } from '@angular/router';
import { TareasComponent } from './tareas-component/tareas-component';
import { FormComponent } from './form-component/form-component';
import { guardGuard } from './guard-guard';

export const routes: Routes = [
    {path:"",component:TareasComponent,  canActivate:[guardGuard]},
    {path:"formulario",component:FormComponent}
];
