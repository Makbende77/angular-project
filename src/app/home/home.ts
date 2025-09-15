import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient} from '@angular/common/http';
import { Navbar } from '../components/navbar/navbar';
import { Footer } from '../components/footer/footer';
import { Router, RouterLink } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Navbar, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home implements OnInit {
  constructor (private http:HttpClient, private router : Router, private cdr: ChangeDetectorRef){}

  products:any =[];
  info: any=[];
 
  async ngOnInit(){
    this.products = await this.http.get("https://hotelbooking.stepprojects.ge/api/Rooms/GetRoomTypes").toPromise();
    this.info=await this.http.get("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll").toPromise();
    this.cdr.detectChanges();
  }

  room() {
    this.router.navigate(["/rooms"]);
  }
  hotels() {
    this.router.navigate(["/hotels"]);
  }
  
}