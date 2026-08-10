import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { CidadeServiceService } from '../service/cidade-service.service';
import { Router } from '@angular/router';
import { Cidade } from '../Model/cidade';

@Component({
  selector: 'app-cidades',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cidades.component.html',
  styleUrl: './cidades.component.css'
})
export class CidadesComponent implements OnInit {
  cidadeForm!: FormGroup;
  listaCidades: Cidade[] = [];

  constructor(
    private fb: FormBuilder,
    private cidadeService: CidadeServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cidadeForm = this.fb.group({
      cidade: ['', Validators.required],
      eleitores: [null, [Validators.required, Validators.min(0)]]
    });

    this.listaCidades = this.cidadeService.listar();
  }

  salvar(): void {
    if (this.cidadeForm.invalid) {
      this.cidadeForm.markAllAsTouched();
      return;
    }

    const novaCidade: Cidade = {
      id: new Date().getTime().toString(),
      cidade: this.cidadeForm.value.cidade,
      eleitores: Number(this.cidadeForm.value.eleitores)
    };

    this.cidadeService.adicionar(novaCidade);

    alert('Cidade salva com sucesso!');
    this.limpar();
    this.router.navigate(['/consulta-cidade']);
  }

  limpar(): void {
    this.cidadeForm.reset();
    this.listaCidades = this.cidadeService.listar();
  }
}
