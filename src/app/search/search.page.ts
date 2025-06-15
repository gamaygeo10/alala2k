import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false,
})
export class SearchPage implements AfterViewInit {

  @ViewChild('carousel', { static: false }) carousel!: ElementRef;

  bannerImages: string[] = [
    'https://picsum.photos/600/300?random=1',
    'https://picsum.photos/600/300?random=2',
    'https://picsum.photos/600/300?random=3',
    'https://picsum.photos/600/300?random=4'
  ];

  activeBannerIndex: number = 0;

  landscapeCards = [
    { img: 'https://picsum.photos/id/101/300/180', title: 'Room Decor', subtitle: 'Popular 2025' },
    { img: 'https://picsum.photos/id/104/300/180', title: 'DIY Crafts', subtitle: 'Creative Ideas' },
    { img: 'https://picsum.photos/id/106/300/180', title: 'Outfits', subtitle: 'Inspo & More' }
  ];

  verticalImages = [
    'https://picsum.photos/200/300?random=5',
    'https://picsum.photos/200/300?random=6',
    'https://picsum.photos/200/300?random=7',
    'https://picsum.photos/200/300?random=8'
  ];

  activeTab: string = 'search';

  ngAfterViewInit() {
    if (this.carousel?.nativeElement) {
      this.carousel.nativeElement.addEventListener('scroll', () => this.onScroll());
    }
  }

  onScroll(): void {
    const el = this.carousel.nativeElement;
    const index = Math.round(el.scrollLeft / el.offsetWidth);
    this.activeBannerIndex = index;
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

    showCreateModal = false;

  toggleCreateModal() {
    this.showCreateModal = !this.showCreateModal;
  }

}
