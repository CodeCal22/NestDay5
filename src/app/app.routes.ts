import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { Item } from './item/item';
import { Productpage } from './productpage/productpage';




export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', component: Home},
    {path: 'products', component: Products},
    {path: 'contact', component: Contact},
    {path: 'item', component: Item},
    {path: 'ppage/:id', component: Productpage}
];
