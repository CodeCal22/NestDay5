import { ChangeDetectorRef, Component } from '@angular/core';
import { Itemcard } from "../itemcard/itemcard";
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-item',
  imports: [Itemcard],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item {
  data: any[] = [];
  constructor(private apiservice: Apiservice,private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.apiservice.getfakestoreitems().subscribe((response: any) => {
      this.data = response;
      this.cdr.detectChanges();
    });
  }
}
