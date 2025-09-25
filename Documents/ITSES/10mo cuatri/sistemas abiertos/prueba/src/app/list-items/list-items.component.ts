import { Component } from '@angular/core';

@Component({
  selector: 'app-list-items',
  templateUrl: './list-items.component.html',
  styleUrl: './list-items.component.scss'
})
export class ListItemsComponent {
  showItems = false;  
  



  cambiarvalor(){ this.showItems = !this.showItems;
    console.log(this.showItems);
  
   }
}
