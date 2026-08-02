import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { ProfileService } from '../../core/services/profile.service';

@Component({
  selector: 'app-dashboard',
  imports: [JsonPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  private readonly profileService = inject(ProfileService);

  profile: any;

  ngOnInit() {
    this.profileService.getProfile().subscribe(res => {
      this.profile = res;
    });
  }
}
