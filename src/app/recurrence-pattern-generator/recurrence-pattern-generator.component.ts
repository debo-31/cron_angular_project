import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recurrence-pattern-generator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recurrence-pattern-generator.component.html',
  styleUrls: ['./recurrence-pattern-generator.component.css']
})
export class RecurrencePatternGeneratorComponent {
  // Add this line to expose Object to the template
  Object = Object;
  
  weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  pattern: string = 'daily';
  time: string = '12:00';
  date: string = '1';
  selectedDays: { [key: string]: boolean } = {
    monday: false, tuesday: false, wednesday: false,
    thursday: false, friday: false, saturday: false, sunday: false
  };
  description: string = '';

  ngOnInit() {
    this.generateDescription();
  }

  onPatternChange(value: string) {
    this.pattern = value;
    this.generateDescription();
  }

  onTimeChange(value: string) {
    this.time = value;
    this.generateDescription();
  }

  toggleDay(day: string) {
    this.selectedDays[day] = !this.selectedDays[day];
    this.generateDescription();
  }

  onDateChange(value: string) {
    this.date = value;
    this.generateDescription();
  }

  generateDescription() {
    const timeStr = this.formatTime(this.time);
    
    switch (this.pattern) {
      case 'daily':
        this.description = `Runs every day at ${timeStr}.`;
        break;
      case 'weekly':
        const selectedDayNames = this.getSelectedDayNames();
        if (selectedDayNames.length > 0) {
          this.description = `Runs every week on ${selectedDayNames.join(', ')} at ${timeStr}.`;
        } else {
          this.description = `Runs every week at ${timeStr}.`;
        }
        break;
      case 'monthly':
        const ordinalDate = this.ordinalSuffix(this.date);
        this.description = `Runs every month on the ${ordinalDate} day at ${timeStr}.`;
        break;
      default:
        this.description = '';
    }
  }

  capitalize(day: string): string {
    return day.charAt(0).toUpperCase() + day.slice(1);
  }

  ordinalSuffix(day: string): string {
    const num = parseInt(day);
    if (isNaN(num)) return day;
    
    const j = num % 10;
    const k = num % 100;
    
    if (j === 1 && k !== 11) {
      return num + 'st';
    }
    if (j === 2 && k !== 12) {
      return num + 'nd';
    }
    if (j === 3 && k !== 13) {
      return num + 'rd';
    }
    return num + 'th';
  }

  getDaysKeys() {
    return Object.keys(this.selectedDays);
  }

  private getSelectedDayNames(): string[] {
    return Object.keys(this.selectedDays)
      .filter(day => this.selectedDays[day])
      .map(day => this.capitalize(day));
  }

  private formatTime(time: string): string {
    if (!time) return '12:00 AM';
    
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    const displayMinutes = minutes.toString().padStart(2, '0');
    
    return `${displayHours}:${displayMinutes} ${period}`;
  }
}
