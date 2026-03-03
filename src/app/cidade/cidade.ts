import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Cidade } from '../cidade';

@Component({
  selector: 'app-cidade',
  standalone: false,
  templateUrl: './cidade.html',
  styleUrl: './cidade.css',
})
export class CidadeComponent {

  formGroupCidade: FormGroup;
  cidades: Cidade[] = [];

  constructor(private formBuilder: FormBuilder) {

    this.formGroupCidade = formBuilder.group({
      name: [''],
      description: [''],
      population: [''],
      size: [''],
      location: ['']
    });

  }

  save() {
    this.cidades.push(this.formGroupCidade.value);
    this.formGroupCidade.reset();
  }

}
