import { Component, inject, signal, computed, effect, afterNextRender } from '@angular/core';
import { Auth } from '../../core/services/auth/auth';
import { Chat } from '../../components/chat/chat';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeCards } from '../../components/home-cards/home-cards';
import { Data } from '../../core/services/data/data';

@Component({
    selector: 'app-home',
    templateUrl: './home.html',
    styleUrl: './home.css',
    imports: [Chat, ReactiveFormsModule, HomeCards],
    host: {
        class: 'app-home'
    }
})
export class Home {
    auth = inject(Auth);
    logged = this.auth.isLoggedIn;

    populares = inject(Data).populares;
    messages = inject(Data).messages;

    maxPopularesDesktop = 5;
    maxPopularesMobile = 3;

    esMovil = signal(false);

    popularesVisibles = computed(() => {
        const limite = this.esMovil() ? this.maxPopularesMobile : this.maxPopularesDesktop;
        return this.populares.slice(0, limite);
    });

    counterMessage = signal(0);
    timeInterval = 3000;

    finalMessage = computed(() => {
        if (!this.messages.length) return null;
        return this.messages[this.counterMessage()];
    });

    constructor() {
        // Detecta el tamaño de pantalla en el navegador
        afterNextRender(() => {
            const mediaQuery = window.matchMedia('(max-width: 768px)');
            this.esMovil.set(mediaQuery.matches);

            const listener = (e: MediaQueryListEvent) => this.esMovil.set(e.matches);
            mediaQuery.addEventListener('change', listener);
        });

        // rotar los mensajes del banner
        effect((onCleanup) => {
            if (this.messages.length <= 1) return;

            const interval = setInterval(() => {
                this.counterMessage.update((index) => (index + 1) % this.messages.length);
            }, this.timeInterval);

            onCleanup(() => clearInterval(interval));
        });
    }
}
