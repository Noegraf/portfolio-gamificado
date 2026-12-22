import { Injectable, inject, signal } from '@angular/core';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import { FirebaseService } from './firebase';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Reutilizamos la misma app de Firebase ya inicializada
  private readonly firebaseService = inject(FirebaseService);
  private readonly auth = getAuth(this.firebaseService.db.app);

  // Estado reactivo del usuario actual
  readonly currentUser = signal<User | null>(null);
  readonly authReady = signal<boolean>(false);

  constructor() {
    onAuthStateChanged(this.auth, (user) => {
      this.currentUser.set(user);
      this.authReady.set(true);
    });
  }

  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}