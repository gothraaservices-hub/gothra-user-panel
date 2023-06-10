import { Component, OnInit, ViewChild } from '@angular/core';

import { OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-auth-testimonials',
  templateUrl: './auth-testimonials.component.html',
  styleUrls: ['./auth-testimonials.component.scss']
})
export class AuthTestimonialsComponent implements OnInit {

  @ViewChild('owlCarousel', { static: false }) owlCarousel: any;

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: true,
    autoplay: false,
    navSpeed: 1000,
    autoplayTimeout: 3000,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1,
      }
    },
    nav: false,
  };

  public testimonials: any[] = TESTIMONIALS;

  constructor() { }

  ngOnInit(): void { }
}

const TESTIMONIALS = [
  {
    id: 1,
    rating: 4,
    testimonial: 'Gothraa has been a great partner for out business. We have seen amazing results thanks to their excellent service and we look forward to continued success!',
    img: '/assets/images/avatars/avatar-testimonial.svg',
    name: 'Amanda Wijethunge',
    designation: 'Marketing Officer, Pappilone'
  },
  {
    id: 2,
    rating: 3,
    testimonial: 'I would be lost without Goothra. Just what I was looking for. Dude, your stuff is the bomb! I would gladly pay over 600 dollars for Goothra',
    img: '/assets/images/avatars/avatar-testimonial.svg',
    name: 'Amanda Wijethunge',
    designation: 'Marketing Officer, Pappilone'
  },
  {
    id: 3,
    rating: 5,
    testimonial: 'Fantastic, I\'m totally blown away by Testimonial Generator!',
    img: '/assets/images/avatars/avatar-testimonial.svg',
    name: 'Amanda Wijethunge',
    designation: 'Marketing Officer, Pappilone'
  },
  {
    id: 4,
    rating: 4,
    testimonial: 'Gothraa has been a great partner for out business. We have seen amazing results thanks to their excellent service and we look forward to continued success!',
    img: '/assets/images/avatars/avatar-testimonial.svg',
    name: 'Amanda Wijethunge',
    designation: 'Marketing Officer, Pappilone'
  },
  {
    id: 5,
    rating: 3,
    testimonial: 'Gothraa has been a great partner for out business. We have seen amazing results thanks to their excellent service and we look forward to continued success!',
    img: '/assets/images/avatars/avatar-testimonial.svg',
    name: 'Amanda Wijethunge',
    designation: 'Marketing Officer, Pappilone'
  },
]