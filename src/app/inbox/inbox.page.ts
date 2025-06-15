import { Component } from '@angular/core';

@Component({
  selector: 'app-inbox',
  templateUrl: './inbox.page.html',
  styleUrls: ['./inbox.page.scss'],
  standalone: false,
})
export class InboxPage {
  activeTab = 'inbox';

  updates = [
    { img: 'https://picsum.photos/60?1', title: 'Inspired by you', time: '3mo' },
    { img: 'https://picsum.photos/60?2', title: "You'll love these", time: '3mo' },
    { img: 'https://picsum.photos/60?3', title: 'These ideas are so you', time: '4mo' },
    { img: 'https://picsum.photos/60?4', title: "You'd vibe with this", time: '4mo' },
    { img: 'https://picsum.photos/60?5', title: 'This could be your vibe', time: '4mo' },
    { img: 'https://picsum.photos/60?6', title: 'Feels like your style', time: '4mo' },
  ];

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  showCreateModal = false;

  toggleCreateModal() {
    this.showCreateModal = !this.showCreateModal;
  }

}
