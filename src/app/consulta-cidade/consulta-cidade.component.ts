import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CidadeServiceService } from '../service/cidade-service.service';
import { Cidade } from '../Model/cidade';

@Component({
  selector: 'app-consulta-cidade',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './consulta-cidade.component.html',
  styleUrl: './consulta-cidade.component.css'
})
export class ConsultaCidadeComponent implements OnInit {
  filtroNome = '';
  cidades: Cidade[] = [];
  todasCidades: Cidade[] = [];

  constructor(
    private cidadeService: CidadeServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarCidades();
  }

  carregarCidades(): void {
    this.todasCidades = this.cidadeService.listar();
    this.cidades = [...this.todasCidades];
  }

  pesquisar(): void {
    const termo = this.filtroNome.trim().toLowerCase();

    if (!termo) {
      this.cidades = [...this.todasCidades];
      return;
    }

    this.cidades = this.todasCidades.filter(c =>
      c.cidade.toLowerCase().includes(termo)
    );
  }

  excluir(id: string | undefined): void {
    if (!id) return;

    if (confirm('Tem certeza que deseja excluir esta cidade?')) {
      this.cidadeService.excluir(id);
      this.carregarCidades();
    }
  }

  editar(id: string | undefined): void {
    if (id) {
      this.router.navigate(['/editar-cidade', id]);
    }
  }

  novaCidade(): void {
    this.router.navigate(['/cidades']);
  }
}
