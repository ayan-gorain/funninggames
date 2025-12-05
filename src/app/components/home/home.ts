import { Component, ViewChild } from '@angular/core';
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-home',
  imports: [Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // 🔥 Correct ViewChild (placed at top of class)
  @ViewChild(Navbar) navbar!: Navbar;

  // 🔥 Called when clicking Get Started
  openMenu() {
    this.navbar.toggleSidebar();
  }


}
