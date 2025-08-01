import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css'],
  imports: []
})
export class Portfolio {
  images: string[] = [
    'assets/images/portfolio/img1.png',
    'assets/images/portfolio/img2.png',
    'assets/images/portfolio/img3.png'
  ];
}
