import {Component, computed, signal} from '@angular/core';
import {UserBiography} from '../user-biography/user-biography';
import {UserAdress} from '../user-adress/user-adress';

@Component({
  selector: 'app-user-profile',
  imports: [
    UserBiography,
    UserAdress
  ],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile {
  firstName = 'John';
   lastName = 'Doe';
   isTrial = signal(false);
   isTrialExpired = signal(false);
   showTrialDuration = computed(()=>this.isTrial() && !this.isTrialExpired())
  activateTrial() {
     this.isTrial.update(trialState => !trialState);
  }


}
