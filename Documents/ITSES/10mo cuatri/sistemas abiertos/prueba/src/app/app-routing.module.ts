import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page/hero-page.component';

const routes: Routes = [
  { path: '', redirectTo: 'hero', pathMatch: 'full' },
  {
    path: 'hero',
    component: HeroPageComponent
  },
  { path: '**', redirectTo: 'hero' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
