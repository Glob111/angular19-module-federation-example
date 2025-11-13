import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FindingsModule} from "./findings.module";

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
  styles: [],
  standalone: true,
  imports: [RouterOutlet, FindingsModule]
})
export class AppComponent {
}

