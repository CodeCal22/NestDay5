import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-productpage',
  imports: [],
  templateUrl: './productpage.html',
  styleUrl: './productpage.css',
})
export class Productpage {
  product: any;
  constructor(private apiService: Apiservice, private cdr: ChangeDetectorRef , private route: ActivatedRoute) {}
  ngOnInit() {
    let id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.apiService.getfakestoreitemID(id).subscribe((response: any) => {
        this.product = response;
        this.cdr.detectChanges();
      });
    };
}
}