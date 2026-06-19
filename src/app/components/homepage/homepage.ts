import { Component } from '@angular/core';
import { Home } from "../home/home";
import { Header } from "../shared/header/header";
import { Footer } from "../shared/footer/footer";

@Component({
  selector: 'app-homepage',
  imports: [Home, Header, Footer],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {}
