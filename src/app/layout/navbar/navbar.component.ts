import { AuthService } from './../../services/auth/auth.service';
import { Component, input, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FlowbiteService } from '../../services/flowbite.service';
import { CartService } from '../../services/cart/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  constructor(private flowbiteService: FlowbiteService, private authService: AuthService, private cartService: CartService) { }

  isLoggedin = input<boolean>(true)
  numberOfItems: number = 0

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      flowbite.initFlowbite();
    });
    this.cartService.cartNumber.subscribe({
      next: (value) => {
        this.numberOfItems = value
      }
    })


    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.cartNumber.next(res.numOfCartItems)

      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  signOut() {
    this.authService.signOut()
  }
}
