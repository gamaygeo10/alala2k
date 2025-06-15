import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage {
  activeTab = 'saved';

  images = [
    'https://picsum.photos/300/450?random=1',
    'https://picsum.photos/300/500?random=2',
    'https://picsum.photos/300/400?random=3',
    'https://picsum.photos/300/550?random=4',
    'https://picsum.photos/300/520?random=5',
    'https://picsum.photos/300/600?random=6',
    'https://picsum.photos/300/480?random=7',
    'https://picsum.photos/300/530?random=8',
    'https://picsum.photos/300/470?random=9'
  ];

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  showCreateModal = false;

  toggleCreateModal() {
    this.showCreateModal = !this.showCreateModal;
  }

  selectedSegment: string = 'pins';

}
