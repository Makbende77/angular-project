import { Component, numberAttribute, OnInit } from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { HttpClient} from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Footer } from '../components/footer/footer';
import { RouterLink} from "@angular/router";
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-rooms',
  imports: [Navbar, CommonModule, FormsModule, Footer, RouterLink],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css'
})
export class Rooms implements OnInit {
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) { }

  Rooms: any = [];
  Filter: any = [];

  priceFrom: number = 10;
  priceTo: number = 2000;

  async ngOnInit() {
    this.Rooms = await this.http.get("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll").toPromise();
    this.Filter = await this.http.get("https://hotelbooking.stepprojects.ge/api/Rooms/GetRoomTypes").toPromise();
    this.cdr.detectChanges();
  }
  async getFiltered(categoryId: any) {
    this.Rooms = await this.http.post(`https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered`, {
      "roomTypeId": categoryId,
      "priceFrom": this.priceFrom,
      "priceTo": this.priceTo,
    }).toPromise();
  }
  async filterByPrice() {
    this.Rooms = await this.http
      .post(`https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered`, {
        roomTypeId: null, // or keep last selected type if you want
        priceFrom: this.priceFrom,
        priceTo: this.priceTo,
      })
      .toPromise();
  }
  

}