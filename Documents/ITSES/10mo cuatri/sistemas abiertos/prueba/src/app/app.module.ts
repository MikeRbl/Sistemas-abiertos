import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListItemsComponent } from './list-items/list-items.component';
import { ItemComponent } from './item/item.component';
import { HeroPageComponent } from './pages/hero/hero-page/hero-page.component';
import { CapitalizadorPipe } from './pipes/capitalizador.pipe'; 

@NgModule({
  declarations: [
    AppComponent,
    ListItemsComponent,
    ItemComponent,
    HeroPageComponent,
    CapitalizadorPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
