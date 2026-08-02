import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { keycloak } from './keycloak.config';

@Injectable({
  providedIn: 'root'
})
export class KeycloakService {

  init() {
    return keycloak.init({
      onLoad: 'check-sso',
      pkceMethod: 'S256'
    });
  }

  login() {
    return keycloak.login();
  }

  logout() {
    return keycloak.logout({
      redirectUri: window.location.origin
    });
  }

  getToken() {
    return keycloak.token;
  }

  updateToken() {
    return keycloak.updateToken(30);
  }

  getParsedToken() {
    return keycloak.tokenParsed;
  }
}
