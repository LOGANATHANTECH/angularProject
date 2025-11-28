import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formdata-componunt',
  imports: [CommonModule, FormsModule],
  templateUrl: './formdata-componunt.html',
  styleUrl: './formdata-componunt.css',
})
export class FormdataComponunt {
  carname: string = '';
  @Output() caradded = new EventEmitter<string>();

  storcarname() {
    this.caradded.emit(this.carname);
    this.carname = '';
    console.log(`Car name is sent to parent component: ${this.caradded}`);
  }
}
