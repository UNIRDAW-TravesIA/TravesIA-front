import { Component, inject, signal, computed } from '@angular/core';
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

    bannerMessage = signal(this.messages[0]);

    finalMessage = computed(() => {
        setInterval(() => {
            this.bannerMessage.set(this.messages[Math.floor(Math.random() * this.messages.length)]);
        }, 5000);
        return this.bannerMessage();
    });
    
    
}