import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Hotels } from './hotels/hotels';
import { Rooms } from './rooms/rooms';
import { BookedRooms } from './booked-rooms/booked-rooms';
import { Room } from './room/room';

export const routes: Routes = [
    {
        path:"",
        component:Home,
        title: "Home"
    },
    {
        path:"hotels",
        component:Hotels,
        title: "Hotels"
    },
    {
        path:"rooms",
        component:Rooms,
        title:"Rooms"
    },
    {
        path:"booked-rooms",
        component:BookedRooms,
        title: "BookedRooms"
    },
    {
        path : "room/:id",
        component : Room,
        title : "Room"
    }
];
