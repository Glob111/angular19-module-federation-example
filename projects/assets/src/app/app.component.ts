import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AssetsModule} from "./assets.module";

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
  styles: [],
  standalone: true,
  imports: [RouterOutlet, AssetsModule]
})
export class AppComponent {
}

