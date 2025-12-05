import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Memeservice {
  private apiURL = "https://meme-api.com/gimme";

    constructor(private http: HttpClient) {}


  // Get random meme
  getMeme(): Observable<any> {
    return this.http.get<any>(this.apiURL);
  }

  // Get memes by category
  getCategoryMeme(category: string): Observable<any> {
    return this.http.get<any>(`${this.apiURL}/${category}`);
  }
}
