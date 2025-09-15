import { Component ,OnInit} from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { Footer } from '../components/footer/footer';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-room',
  imports: [Footer, Navbar,FormsModule,CommonModule],
  templateUrl: './room.html',
  styleUrl: './room.css'
})
export class Room implements OnInit{
  constructor( private http: HttpClient, private url : ActivatedRoute, private cdr: ChangeDetectorRef) { }

  room:any = [];

  ngOnInit() {
    var thi_s =  this;

    this.http.get("https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/" + this.url.snapshot.params["id"]).subscribe({
      next : function(response) {
        thi_s.room = [response]
      }
    });

    this.cdr.detectChanges();
  }
  
  Booking(id: any, formData:any ): void {
    console.log(formData);
    this.http.post("https://hotelbooking.stepprojects.ge/api/Booking",{
      roomID: id,
      checkInDate: formData.checkIn,
      checkOutDate: formData.checkOut,
      totalPrice:2000,
      isConfirmed: true,
      customerName: formData.fullName,
      customerId: "0",
      customerPhone: formData.phoneNumber.toString()
    })
      
    .subscribe({
      next: (response) => console.log("Booking successful", response),
      error: (err) => console.log("Booking error", err)
    });
  }
}
