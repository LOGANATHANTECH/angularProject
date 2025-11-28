import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipe-componunt',
  imports: [CommonModule],
  templateUrl: './pipe-componunt.html',
  styleUrl: './pipe-componunt.css',
})
export class PipeComponunt {
  public toDate=new Date();
}
