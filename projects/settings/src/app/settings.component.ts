import { Component } from '@angular/core';

interface Setting {
  key: string;
  label: string;
  value: string | boolean;
  type: 'text' | 'boolean' | 'select';
  options?: string[];
}

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
  standalone: false,
})
export class SettingsComponent {
  settings: Setting[] = [
    {
      key: 'theme',
      label: 'Theme',
      value: 'light',
      type: 'select',
      options: ['light', 'dark', 'auto']
    },
    {
      key: 'notifications',
      label: 'Enable Notifications',
      value: true,
      type: 'boolean'
    },
    {
      key: 'autoRefresh',
      label: 'Auto Refresh',
      value: false,
      type: 'boolean'
    },
    {
      key: 'refreshInterval',
      label: 'Refresh Interval (seconds)',
      value: '30',
      type: 'text'
    },
    {
      key: 'language',
      label: 'Language',
      value: 'en',
      type: 'select',
      options: ['en', 'es', 'fr', 'de']
    }
  ];

  updateSetting(setting: Setting, value: string | boolean) {
    setting.value = value;
    // In a real app, you would save this to a backend
    console.log(`Updated ${setting.key} to ${value}`);
  }
}

