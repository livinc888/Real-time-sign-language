import {Component} from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonIcon,
} from '@ionic/angular/standalone';
import {addIcons} from 'ionicons';
import {alertCircleOutline, code, language} from 'ionicons/icons';
import {NtkmeButtonModule} from '@ctrl/ngx-github-buttons';

@Component({
  selector: 'app-contribute',
  templateUrl: './contribute.component.html',
  styleUrls: ['./contribute.component.scss'],
  imports: [
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonIcon,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    NtkmeButtonModule,
  ],
})
export class ContributeComponent {
  cards = [
    {
      id: 'develop',
      icon: 'code',
      title: 'Enhance the System',
      subtitle: 'Improve recognition accuracy. Enhance sign animation. Optimize system performance.',
      content:
        'By contributing to the development of the app, you can help improve the quality of the code, fix any existing bugs, and even implement new features and models. You can find the source code on GitHub and start contributing today. Every line of code counts!',
      action: {
        text: 'View on GitHub',
        url: 'https://github.com/sign/translate',
      },
    },
    {
      id: 'translate',
      icon: 'language',
      title: 'Translate',
     subtitle: 'Add new sign gestures. Expand the vocabulary. Improve translation coverage.',
     content: 'Our system converts text into sign language animations and hand sign images. You can help expand the sign language database by adding more gestures, improving sign mappings, and increasing vocabulary coverage so that the system can support more real-world conversations.',
      action: {
        text: 'View on GitHub',
        url: 'https://github.com/sign/translate/tree/master/src/assets/i18n',
      },
    },
    {
      id: 'feedback',
      icon: 'alert-circle-outline',
     title: 'Provide Feedback',
     subtitle: 'Report issues. Suggest improvements. Help make the system better.',
     content: 'Your feedback helps us make the platform better. If you encounter issues, notice translation errors, or have suggestions for improving usability and accessibility, please share your ideas. Every suggestion helps us build a more effective communication tool.',
      action: {
        text: 'Give Feedback',
        url: 'https://github.com/sign/translate/issues',
      },
    },
  ];

  constructor() {
    addIcons({code, language, alertCircleOutline});
  }
}
