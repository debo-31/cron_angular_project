import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cron-expression-evaluator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cron-expression-evaluator.component.html',
  styleUrls: ['./cron-expression-evaluator.component.css']
})
export class CronExpressionEvaluatorComponent {
  cronExpression: string = '';
  cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
  activeFields = { seconds: false, minutes: false, hours: false, days: false, month: false, dayOfWeek: false };

  onCronChange(value: string | Event) {
    // Handle both string and Event types
    const cronString = typeof value === 'string' ? value : (value.target as HTMLInputElement).value;
    
    // Reset all fields to default
    this.resetFields();
    
    if (!cronString || cronString.trim() === '') {
      return;
    }
    
    // Split the cron expression and trim whitespace
    const parts = cronString.trim().split(/\s+/);
    
    // Check if we have exactly 6 parts
    if (parts.length !== 6) {
      return; // Keep default values
    }
    
    // Parse each field
    const fieldNames = ['seconds', 'minutes', 'hours', 'days', 'month', 'dayOfWeek'];
    
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i].trim();
      const fieldName = fieldNames[i];
      
      if (part && part !== '*') {
        this.cronFields[fieldName as keyof typeof this.cronFields] = part;
        this.activeFields[fieldName as keyof typeof this.activeFields] = true;
      } else {
        this.cronFields[fieldName as keyof typeof this.cronFields] = '*';
        this.activeFields[fieldName as keyof typeof this.activeFields] = false;
      }
    }
  }

  private resetFields() {
    this.cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
    this.activeFields = { seconds: false, minutes: false, hours: false, days: false, month: false, dayOfWeek: false };
  }
}
