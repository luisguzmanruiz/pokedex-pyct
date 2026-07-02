import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonLoading, IonChip, IonLabel } from '@ionic/angular/standalone';
import { PokemonService } from '../../services/pokemon';
import { PokemonWithTypes } from '../../interfaces/pokemon.interface';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonLoading, IonChip, IonLabel]
})
export class ListPokemonsPage implements OnInit {

  pokemons: PokemonWithTypes[] = [];
  offset: number = 0;
  limit: number = 20;
  isLoading: boolean = true;

  constructor(private pokemonService: PokemonService, private router: Router) {}

  ngOnInit() {
    this.loadPokemons();
  }

  loadPokemons(event?: any) {
    this.pokemonService.getPokemons(this.limit, this.offset).subscribe(data => {
      const requests = data.results.map(p => this.pokemonService.getPokemonById(this.getIdFromUrl(p.url)));
      forkJoin(requests).subscribe(details => {
        const newPokemons: PokemonWithTypes[] = details.map((d, i) => ({
          name: data.results[i].name,
          url: data.results[i].url,
          id: d.id,
          types: d.types.map(t => t.type.name),
          image: d.sprites.other['official-artwork'].front_default
        }));
        this.pokemons = [...this.pokemons, ...newPokemons];
        this.offset += this.limit;
        this.isLoading = false;
        if (event) event.target.complete();
      });
    });
  }

  getIdFromUrl(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 2]);
  }

  goToDetail(id: number) {
    this.router.navigate(['/detail-pokemon', id]);
  }
}