import {Component, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-logo',
  imports: [],
  templateUrl: './logo.html',
  styleUrl: './logo.scss'
})
export class Logo {
  @Output() chooseColor = new EventEmitter<string>();

  public pick(color: string) {
    this.chooseColor.emit(color);
  }
}
