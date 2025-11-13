import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {SettingsModule} from "./settings.module";

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
  styles: [],
  standalone: true,
  imports: [RouterOutlet, SettingsModule]
})
export class AppComponent {
}

