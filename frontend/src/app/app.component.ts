import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// The root just shows the current page: home, admin login or admin dashboard
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent {}
