import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultaCidadeComponent } from './consulta-cidade.component';

describe('ConsultaCidadeComponent', () => {
  let component: ConsultaCidadeComponent;
  let fixture: ComponentFixture<ConsultaCidadeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaCidadeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ConsultaCidadeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
