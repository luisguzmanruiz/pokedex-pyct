import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonImg, IonChip, IonLabel, IonBackButton, IonButtons, IonLoading, IonProgressBar } from '@ionic/angular/standalone';
import { PokemonService } from '../../services/pokemon';
import { Pokemon } from '../../interfaces/pokemon.interface';

@Component({
  selector: 'app-detail-pokemon',
  templateUrl: './detail-pokemon.page.html',
  styleUrls: ['./detail-pokemon.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonImg, IonChip, IonLabel, IonBackButton, IonButtons, IonLoading, IonProgressBar]
})
export class DetailPokemonPage implements OnInit {

  pokemon: Pokemon | null = null;
  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pokemonService.getPokemonById(parseInt(id)).subscribe(data => {
        this.pokemon = data;
        this.isLoading = false;
      });
    }
  }

  getStatPercent(value: number): number {
    return value / 255;
  }
}