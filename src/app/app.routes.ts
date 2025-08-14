import { PagenotfoundComponent } from './layout/blank/pagenotfound/pagenotfound.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './layout/blank/home/home.component';
import { FooterComponent } from './layout/footer/footer.component';
import { BrandsComponent } from './layout/blank/brands/brands.component';
import { ProductsComponent } from './layout/blank/products/products.component';
import { WishlistComponent } from './layout/blank/wishlist/wishlist.component';
import { CategoriesComponent } from './layout/blank/categories/categories.component';
import { CartComponent } from './layout/blank/cart/cart.component';
import { LoginComponent } from './layout/auth/login/login.component';
import { RegisterComponent } from './layout/auth/register/register.component';
import { BlankComponent } from './layout/blank/blank.component';
import { AuthComponent } from './layout/auth/auth.component';
import { authGuard } from './guards/auth/auth.guard';
import { loggedGuard } from './guards/logged/logged.guard';
import { ForgotComponent } from './forgot/forgot.component';
import { CheckoutComponent } from './layout/checkout/checkout/checkout.component';
import { AllordersComponent } from './layout/allorders/allorders/allorders.component';
import { DetailsComponent } from './layout/blank/details/details/details.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: '', component: BlankComponent, canActivate: [authGuard], children: [
      { path: 'home', component: HomeComponent },
      { path: 'cart', component: CartComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'brands', component: BrandsComponent },
      { path: 'details/:id', component: DetailsComponent },
      { path: 'allorders', component: AllordersComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'wishlist', component: WishlistComponent },
      { path: 'checkout/:id', component: CheckoutComponent }

    ]
  },
  {
    path: '', component: AuthComponent, canActivate: [loggedGuard], children: [
      { path: 'login', component: LoginComponent },
      { path: 'forgot', component: ForgotComponent },
      { path: 'register', component: RegisterComponent },
    ]
  },
  { path: '**', component: PagenotfoundComponent }
];
