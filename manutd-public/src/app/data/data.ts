import { Component, OnInit, inject, ChangeDetectorRef, signal } from '@angular/core';
import { ManutdData, Staff, Player } from '../manutd-data';

@Component({
  imports: [],
  selector: 'app-data',
  styleUrl: './data.css',
  templateUrl: './data.html',
})
export class Data {
  private manutdData = inject(ManutdData);
  private cdr = inject(ChangeDetectorRef); // 1. Inject ChangeDetectorRef

  protected readonly title = signal('Squad Data');
  protected readonly strapline = signal('Every player and staff member, loaded live from the API');

  players: Player[] = []; // Declare players with no initial hardcoded value
  staff: Staff[] = [];    // Declare staff with no initial hardcoded value

  private async getPlayers(): Promise<void> {
    try {
      this.players = await this.manutdData.getPlayers();
      console.log('Fetched players:', this.players);

      this.cdr.detectChanges(); // 2. Force Angular to render the new data!
    } catch (error) {
      console.error('Error fetching players:', error);
    }
  }

  private async getStaff(): Promise<void> {
    try {
      this.staff = await this.manutdData.getStaff();
      console.log('Fetched staff:', this.staff);

      this.cdr.detectChanges(); // Force Angular to render the new data!
    } catch (error) {
      console.error('Error fetching staff:', error);
    }
  }

  ngOnInit(): void {
    this.getPlayers();
    this.getStaff();
  }
}
