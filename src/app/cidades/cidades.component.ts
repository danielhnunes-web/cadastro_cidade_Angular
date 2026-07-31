import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Cidade{
  id: number;
  nome: string;
  eleitores: number;
}

@Component({
  selector: 'app-cidades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cidades.component.html',
  styleUrl: './cidades.component.css'
})
export class CidadesComponent {
  nomeCidade: string = '';
  numeroEleitores: number | null = null;
  listaCidades: Cidade[] = [];
  private proximoId = 1;

  cadastrarCidade(): void {
    if(!this.nomeCidade.trim() || this.numeroEleitores === null || this.numeroEleitores < 0){
      alert('Por Favor, informe o nome da cidadde e um número válido de eleitores.');
      return;
    }

    const novaCidade: Cidade = {
        id: this.proximoId++,
        nome: this.nomeCidade.trim(),
        eleitores: this.numeroEleitores
    };

    this.listaCidades.push(novaCidade);
    this.limparFormulario();
  }

  limparFormulario(): void {
    this.nomeCidade = '';
    this.numeroEleitores = null;
  }
}
