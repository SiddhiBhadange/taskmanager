import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],   // 👈 ADD THIS
  templateUrl: './app.html',
  styleUrls: ['./app.scss']   // 👈 also fix here (see next error)
})
export class AppComponent {}