import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { HeroService } from '../hero.service';
import { Hero } from '../hero.model';

@Component({
  selector: 'her-heroes',
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.css']
})
export class HeroesComponent {
    heroes!: Hero[];
    selectedHero!: Hero;
    
    constructor(private heroService: HeroService, private router: Router) {}
  
    ngOnInit(): void {
      this.getHeroes();
    }
  
    onSelect(hero: Hero): void {
      this.selectedHero = hero;
    }
  
    getHeroes(): void {
      this.heroService.getHeroes().then(heroes => this.heroes = heroes);
    }

    gotoDetail(): void {
      this.router.navigate(['/detail', this.selectedHero.id]);
    }
    
}
