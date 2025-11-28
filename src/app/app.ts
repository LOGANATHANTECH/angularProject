import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';
import { SignaleComponunt } from './signals/signale-componunt/signale-componunt';
import { NgforComponunt } from './ngfor/ngfor-componunt/ngfor-componunt';
import { PipeComponunt } from './pipes/pipe-componunt/pipe-componunt';
import { FormdataComponunt } from './io/formdata-componunt/formdata-componunt';
import { InpottestComponumt } from './io/inpottest-componumt/inpottest-componumt';
import { ListDataComponunt } from './io/list-data-componunt/list-data-componunt';

@Component({
  selector: 'app-root',
  imports: [/*RouterOutlet,*/ Counter,SignaleComponunt,NgforComponunt,PipeComponunt,FormdataComponunt,ListDataComponunt],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MyFirstApp');
enteredcarlist:string[]=["bbb"];
  addedthatcar(carname:string){
    this.enteredcarlist.push(carname);
    console.log(carname+" from app componunt");
    console.log(this.enteredcarlist);
    
  }

}
