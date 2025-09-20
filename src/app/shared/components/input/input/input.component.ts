import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css'
})
export class InputComponent {

  @Input() Control: any;
  @Input() type!: string;
  @Input() element: string = 'input'
  @Input() id!: string;
  @Input() label!: string;

  flag: boolean = true;


}
