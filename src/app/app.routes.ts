import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
    { path: '', component: Home },            // <== الصفحة الرئيسية
    { path: 'home', component: Home },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'portfolio', component: Portfolio },
    { path: '**', component: NotFound }
];
