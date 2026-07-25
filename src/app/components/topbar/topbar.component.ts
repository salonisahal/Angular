import { Component, ViewEncapsulation, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './topbar.component.html',
  encapsulation: ViewEncapsulation.None
})
export class TopBarComponent {
  private router = inject(Router);
  constructor(public auth: AuthService, public theme: ThemeService) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
