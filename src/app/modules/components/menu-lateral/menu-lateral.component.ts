import { Component } from '@angular/core';
import {navigationTree} from "./navigation-tree";
import {RouterLink} from "@angular/router";
import {NavigationTreeModel} from "../../models/navigationTree.model";
import {NgClass, NgForOf, NgIf} from "@angular/common";


@Component({
  selector: 'app-menu-lateral',
  standalone: true,
  imports: [
    RouterLink,
    NgForOf,
    NgIf,
    NgClass
  ],
  templateUrl: './menu-lateral.component.html',
  styleUrl: './menu-lateral.component.css'
})
export class MenuLateralComponent {
  collapsed: boolean = false;
  navigationData: NavigationTreeModel[] = navigationTree

  toggleMenu(){
      this.collapsed = !this.collapsed;
  }

  closeMenu(): void {
    this.collapsed = false;
  }
}
