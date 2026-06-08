import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Perfil } from './components/perfil/perfil';
import { Contador } from './components/contador/contador';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Perfil, Contador],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}