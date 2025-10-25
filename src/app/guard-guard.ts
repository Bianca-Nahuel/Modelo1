import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TareasService } from './services/tareas-service';
import { map } from 'rxjs';

export const guardGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)
  let tareaService = inject(TareasService)

  return tareaService.getTareas().pipe(
    map(
      tareas => tareas.length === 0? router.createUrlTree(["/formulario"]) : true
    )
  );
};
