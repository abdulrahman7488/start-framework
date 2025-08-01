import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { About } from "./components/about/about";
import { Contact } from "./components/contact/contact";
import { Home } from "./components/home/home";
import { Portfolio } from "./components/portfolio/portfolio";
import { Footer } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, About, Contact, Home, Portfolio, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'start-framework';
}
