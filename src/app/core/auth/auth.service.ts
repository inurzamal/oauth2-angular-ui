import { Injectable, inject, signal } from '@angular/core';
import { KeycloakService } from '../security/keycloak.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly keycloakService = inject(KeycloakService);

  readonly authenticated = signal(false);
  readonly username = signal<string | null>(null);

  async initialize(): Promise<void> {

    const authenticated = await this.keycloakService.init();

    this.authenticated.set(authenticated);

    if (authenticated) {
      this.username.set(
        this.keycloakService.getParsedToken()?.['preferred_username'] as string
      );
    }
  }

  login() {
    return this.keycloakService.login();
  }

  logout() {
    return this.keycloakService.logout();
  }

  getToken() {
    return this.keycloakService.getToken();
  }

  updateToken() {
    return this.keycloakService.updateToken();
  }
}
