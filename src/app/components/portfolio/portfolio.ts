import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css'],
  imports: [CommonModule]
})
export class Portfolio {
  images: string[] = [
    '/images/portfolio/imgi_1_poert1.png',
    '/images/portfolio/imgi_2_port2.png',
    '/images/portfolio/imgi_3_port3.png',
    '/images/portfolio/imgi_1_poert1.png',
    '/images/portfolio/imgi_2_port2.png',
    '/images/portfolio/imgi_3_port3.png',
  ];
}
