import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Meme } from './components/meme/meme';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'home',component:Home},
    {path:'memes',component:Meme}
];
