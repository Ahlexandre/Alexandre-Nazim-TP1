import { Component, signal } from '@angular/core';
import {Header} from './layout/header/header';
import {Footer} from './layout/footer/footer';
import {Logo} from './logo/logo';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ Header, Footer, Logo, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public color: string = '';

  public changeColor(color: string): void {
    this.color = color;
  }

  protected readonly title = signal('alexandrenazimTP1');
}
