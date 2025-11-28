import { Component, computed, Signal,signal} from '@angular/core';

@Component({
  selector: 'app-signale-componunt',
  imports: [],
  templateUrl: './signale-componunt.html',
  styleUrl: './signale-componunt.css',
})
export class SignaleComponunt {
  public count = signal(0);
  public doublrdCount: Signal<number> = computed(() => this.count() * 2);

  public increment() {
    this.count.set(this.count() + 1);
  }

  public decrement() {
    this.count.set(this.count() - 1);
  }



}

