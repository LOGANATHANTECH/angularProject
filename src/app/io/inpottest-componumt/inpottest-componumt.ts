import { Component, Input, numberAttribute } from '@angular/core';

@Component({
  selector: 'app-inpottest-componumt',
  imports: [],
  templateUrl: './inpottest-componumt.html',
  styleUrl: './inpottest-componumt.css',
})
export class InpottestComponumt {

  @Input({ required: false, alias: 'account-holder-name', transform: numberAttribute }) accountHolderName: string = "Not assigned in parent component template ";

  @Input({ required: true, alias: 'account-id' }) accountId: string = "Not assigned in parent component template ";

}
