import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-customer-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h2>AutoTrack Customer Panel</h2>
    <router-outlet />
  `
})
export class CustomerLayout {}