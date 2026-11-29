import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Data {

  populares: Array<any> = [
    {
      title: 'París',
      duracion: '5 días',
      descripcion: 'Descubre la ciudad del amor y la luz. Un viaje inolvidable te espera.',
      image: 'https://picsum.photos/id/25/200/300',
      tags: ['romance', 'ciudad', 'cultura', 'gastronomía'],
      url: '/details/paris'
    },
    {
      title: 'Roma',
      duracion: '7 días',
      descripcion: 'Explora la historia y la cultura de la capital italiana.',
      image: 'https://picsum.photos/id/26/200/300',
      tags: ['historia', 'cultura'],
      url: '/details/roma'
    },
    {
      title: 'Londres',
      duracion: '6 días',
      descripcion: 'Vive la historia y la modernidad de la capital británica.',
      image: 'https://picsum.photos/id/27/200/300',
      tags: ['historia', 'modernidad', 'cultura', 'gastronomía'],
      url: '/details/londres'
    },
    {
      title: 'Barcelona',
      duracion: '4 días',
      descripcion: 'Disfruta del arte, la arquitectura y las playas de la ciudad condal.',
      image: 'https://picsum.photos/id/28/200/300',
      tags: ['arte', 'arquitectura', 'playas', 'cultura', 'gastronomía'],
      url: '/details/barcelona'
    }, {
      title: 'Perú',
      duracion: '5 días',
      descripcion: 'Explora la riqueza cultural y natural de Perú. Un viaje inolvidable te espera.',
      image: 'https://picsum.photos/id/29/200/300',
      tags: ['cultura', 'naturaleza'],
      url: '/details/peru'
    },
    {
      title: 'Calatrava',
      duracion: '7 días',
      descripcion: 'Descubre la obra arquitectónica de Santiago Calatrava.',
      image: 'https://picsum.photos/id/30/200/300',
      tags: ['historia', 'cultura'],
      url: '/details/calatrava'
    },
    {
      title: 'Nueva York',
      duracion: '6 días',
      descripcion: 'Vive la historia y la modernidad de la ciudad que nunca duerme.',
      image: 'https://picsum.photos/id/31/200/300',
      tags: ['historia', 'modernidad'],
      url: '/details/nueva-york'
    },
    {
      title: 'Asturias',
      duracion: '4 días',
      descripcion: 'Disfruta de la naturaleza, la cultura y la gastronomía de Asturias.',
      image: 'https://picsum.photos/id/32/200/300',
      tags: ['arte', 'arquitectura', 'playas'],
      url: '/details/asturias'
    }
  ];

  messages: Array<any> = [
    {
      message: 'Explora el mundo con TravesIA',
      author: 'El equipo de TravesIA'
    },
    {
      message: 'Organizar mi viaje fue mucho más fácil con TravesIA',
      author: 'noeViajaConmigo'
    },
    {
      message: 'Me ahorró tiempo y esfuerzo en organizar un viaje que siempre había soñado',
      author: 'JuanTravel'
    }
  ];
}
