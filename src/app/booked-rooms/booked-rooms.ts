import { Component, OnInit } from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Footer } from '../components/footer/footer';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-booked-rooms',
  imports: [Navbar, CommonModule, Footer ],
  templateUrl: './booked-rooms.html',
  styleUrl: './booked-rooms.css'
})
export class BookedRooms implements OnInit{
  loadBookings: any;
  constructor (private http:HttpClient, private cdr: ChangeDetectorRef){}
  rooms: any=[];

  ngOnInit(){
    var _this_ = this;

    this.http.get("https://hotelbooking.stepprojects.ge/api/Booking").subscribe({
      next : function(response) {
        _this_.rooms = response;
      }
    });

    this.cdr.detectChanges();
  }

  Delete(id: any): void {
  console.log("Deleting booking with ID:", id);

  this.http.delete("https://hotelbooking.stepprojects.ge/api/Booking/" + id)
    .subscribe({
      next: () => {
        alert("Deleted successfully");
        this.loadBookings(); // your reload method
      },
      error: (err) => {
        console.error("Delete failed:", err);
      }
    });
  }
}