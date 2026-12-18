import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
  selector: 'app-nf',
  templateUrl: './nf.component.html',
  styleUrls: ['./nf.component.css']
})
export class NfComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
