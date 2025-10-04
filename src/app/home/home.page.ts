import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // ← AGREGAR ESTA LÍNEA
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonSearchbar,
  IonMenu,
  IonMenuButton,
  IonMenuToggle,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    // Estructura principal
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,

    // Botones y navegación
    IonButtons,
    IonButton,
    IonIcon,
    IonMenu,
    IonMenuButton,
    IonMenuToggle,

    // Tarjetas y layout
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,

    // Extras
    IonSearchbar,
    IonList,
    IonItem,
    IonLabel,
    RouterLink  // ← AGREGAR AQUÍ TAMBIÉN
  ]
})
export class HomePage {}