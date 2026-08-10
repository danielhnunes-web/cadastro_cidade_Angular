import { Injectable } from '@angular/core';
import { Cidade } from '../Model/cidade';

@Injectable({
  providedIn: 'root'
})
export class CidadeServiceService {
  private listaCidades: Cidade[] = [];

  constructor() {}

  listar(): Cidade[] {
    return this.listaCidades;
  }

  buscarPorId(id: string | undefined): Cidade | undefined{
    if (!id) return undefined;
    return this.listaCidades.find(c => String(c.id) === String(id));
  }

  adicionar(cidade: Cidade): void {
  
    if (!cidade.id) {
      cidade.id = new Date().getTime().toString();
    }
    this.listaCidades.push(cidade);
  }

  atualizar(cidadeAtualizada: Cidade): void {
    if (!cidadeAtualizada.id) return;
    
    const index = this.listaCidades.findIndex(
      c => String(c.id) === String(cidadeAtualizada.id)
    );
    
    if (index !== -1) {
      this.listaCidades[index] = { ...cidadeAtualizada };
    }
  }

  excluir(id: string | undefined): void{
    if(!id) return;
    this.listaCidades = this.listaCidades.filter(c => String(c.id) !== String(id));
  }
}
