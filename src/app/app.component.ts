import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CidadesComponent } from './cidades/cidades.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CidadesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'cadastro-cidades';
}
