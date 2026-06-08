import { Component } from '@angular/core';

@Component({
  selector: 'app-contador',
  standalone: true,
  templateUrl: './contador.html',
  styleUrl: './contador.css'
})
export class Contador {

  contador = 0;

  aumentar() {
    this.contador++;
  }
}