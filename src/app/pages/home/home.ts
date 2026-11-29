import { Component, inject, signal, computed, effect } from '@angular/core';
import { Auth } from '../../core/services/auth/auth';
import { Chat } from '../../components/chat/chat';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeCards } from '../../components/home-cards/home-cards';
import { Data } from '../../core/services/data/data';

/**
 * Página de inicio, mostrada en la ruta raíz (`/`).
 *
 * @remarks La clase no tiene lógica propia. La plantilla es un texto provisional.
 */
@Component({
    selector: 'app-home',
    templateUrl: './home.html',
    styleUrl: './home.css',
    imports: [Chat, ReactiveFormsModule, HomeCards]
})

export class Home {
    
    auth = inject(Auth);
    logged = this.auth.isLoggedIn;

    populares = inject(Data).populares;

    messages = inject(Data).messages;

    counterMessage = signal(0);

    timeInterval = 3000;

    finalMessage = computed(() => {
        if (!this.messages.length) return null;
        return this.messages[this.counterMessage()];
    });
    
    constructor() {
        effect((onCleanup) => {

            if (this.messages.length <= 1) return;

            const interval = setInterval(() => {
                this.counterMessage.update((index) => (index + 1) % this.messages.length);
            }, this.timeInterval);

            onCleanup(() => clearInterval(interval));
        });
    }
}