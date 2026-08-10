import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CidadeServiceService } from '../service/cidade-service.service';

@Component({
  selector: 'app-editar-cidade',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './editar-cidade.component.html',
  styleUrl: './editar-cidade.component.css'
})
export class EditarCidadeComponent implements OnInit {
  cidadeForm!: FormGroup;
  private id!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private cidadeService: CidadeServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cidadeForm = this.fb.group({
      cidade: ['', Validators.required],
      eleitores: [null, [Validators.required, Validators.min(0)]]
    });

    this.id = this.route.snapshot.paramMap.get('id') ?? '';

    const cidade = this.cidadeService.buscarPorId(this.id);

    if (!cidade) {
      alert('Cidade não encontrada.');
      this.router.navigate(['/consulta-cidade']);
      return;
    }

    this.cidadeForm.patchValue({
      cidade: cidade.cidade,
      eleitores: cidade.eleitores
    });
  }

  salvar(): void {
    if (this.cidadeForm.invalid || !this.id) {
      this.cidadeForm.markAllAsTouched();
      return;
    }

    this.cidadeService.atualizar({
      id: this.id,
      cidade: this.cidadeForm.value.cidade,
      eleitores: Number(this.cidadeForm.value.eleitores)
    });

    alert('Cidade atualizada com sucesso!');
    this.router.navigate(['/consulta-cidade']);
  }

  voltar(): void {
    this.router.navigate(['/consulta-cidade']);
  }
}
