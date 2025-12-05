import { Component } from '@angular/core';
import { Memeservice } from '../../service/memeservice';
import { Navbar } from '../navbar/navbar';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-meme',
  standalone: true,
  imports: [Navbar, RouterModule],
  templateUrl: './meme.html',
  styleUrl: './meme.css',
})
export class Meme {

  categories = [
    { name: "Random", key: "" },
    { name: "Programming", key: "programming" },
    { name: "Dank", key: "dankmemes" },
    { name: "Wholesome", key: "wholesomememes" },
    { name: "Anime", key: "animemes" },
    { name: "Indian", key: "IndianDankMemes" }
  ];

  memes: string[] = [];
  index = 0;

  memeUrl: string | null = null;
  loading = false;

  currentCategory = "";

  constructor(private memeService: Memeservice) {
    this.nextMeme();
  }

  loadCategory(category: string) {
    this.currentCategory = category;
    this.memes = [];
    this.index = 0;
    this.nextMeme();
  }

  nextMeme() {
    this.loading = true;

    const call = this.currentCategory
      ? this.memeService.getCategoryMeme(this.currentCategory)
      : this.memeService.getMeme();

    call.subscribe({
      next: (data) => {
        this.memes.push(data.url);
        this.index = this.memes.length - 1;
        this.memeUrl = data.url;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.memeUrl = null;
      }
    });
  }

  previousMeme() {
    if (this.index > 0) {
      this.index--;
      this.memeUrl = this.memes[this.index];
    }
  }
}
