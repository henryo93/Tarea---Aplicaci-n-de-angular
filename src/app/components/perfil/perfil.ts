import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  standalone: true,
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {
  nombre: string = 'Henry';
  carrera: string = 'Ingeniería en Sistemas';
}