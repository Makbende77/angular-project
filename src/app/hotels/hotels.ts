import { Component, OnInit } from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Footer } from '../components/footer/footer';
import { RouterLink,Router} from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-hotels',
  imports: [Navbar, CommonModule, Footer],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css'
})
export class Hotels implements OnInit {
  constructor(private http: HttpClient, private router : Router, private cdr: ChangeDetectorRef) { }

  
  Hotels: any = [];


  async ngOnInit() {
    this.Hotels = await this.http.get("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll").toPromise();
    this.cdr.detectChanges();
  }
  
  viewrooms() {
    this.router.navigate(["/rooms"]);
  }
  
    
}