import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Params }   from '@angular/router';
import { Location }                 from '@angular/common';
import { switchMap } from 'rxjs';

import { HeroService } from '../hero.service';
import { Hero } from '../hero.model';

@Component({
  selector: 'her-hero-detail',
  templateUrl: './hero-detail.component.html',
  styleUrls: ['./hero-detail.component.css']
})
export class HeroDetailComponent {
  @Input() hero!: Hero;

    constructor(
    private heroService: HeroService,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.route.params
      .subscribe( (params) => this.heroService.getHero(+params['id']).then(hero => this.hero = hero));
    console.log(this.hero);
  }

  goBack(): void {
    this.location.back();
  }
}
