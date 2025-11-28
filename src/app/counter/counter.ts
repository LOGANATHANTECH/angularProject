import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  public Count:number = 0;

  public get count():number {
    return this.count;
  }
  public increment() {
    this.Count++;
  } 
  public decrement() {
    if (this.Count > 0) {
      this.Count--;
    }
  }

}
