import { Routes } from '@angular/router';
import { CrudComponent } from './crud/crud.component';

export const routes: Routes = [
    {
        path: '',
       component:CrudComponent,
        pathMatch:'full',
        title:'crud'
    },
    {
        path: 'crud',
       component:CrudComponent,
        title:'crud'
    },
];
