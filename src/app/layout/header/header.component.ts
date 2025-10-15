import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  searchMovie: string = '';
  @Output() search = new EventEmitter<string>();

  onSearchChange() {
    this.search.emit(this.searchMovie);
  }
}
