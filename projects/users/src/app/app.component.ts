import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {UsersModule} from "./users.module";

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
  styles: [],
  standalone: true,
  imports: [RouterOutlet, UsersModule]
})
export class AppComponent {
}

