import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list-data-componunt',
  imports: [],
  templateUrl: './list-data-componunt.html',
  styleUrl: './list-data-componunt.css',
})
export class ListDataComponunt {
  @Input({ required: true, alias: "carlist" }) carlist: string[] = [];
}
