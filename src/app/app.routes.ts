import { Routes } from '@angular/router';
import { CidadesComponent } from './cidades/cidades.component';
import { ConsultaCidadeComponent } from './consulta-cidade/consulta-cidade.component';
import { EditarCidadeComponent } from './editar-cidade/editar-cidade.component';

export const routes: Routes = [
  { path: '', redirectTo: 'cidades', pathMatch: 'full' },
  { path: 'cidades', component: CidadesComponent },
  { path: 'consulta-cidade', component: ConsultaCidadeComponent },
  { path: 'editar-cidade/:id', component: EditarCidadeComponent },
  { path: '**', redirectTo: 'cidades' }
];
