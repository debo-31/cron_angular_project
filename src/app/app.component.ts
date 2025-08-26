import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CronExpressionEvaluatorComponent } from './cron-expression-evaluator/cron-expression-evaluator.component';
import { RecurrencePatternGeneratorComponent } from './recurrence-pattern-generator/recurrence-pattern-generator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CronExpressionEvaluatorComponent, RecurrencePatternGeneratorComponent],
  template: `
    <div class="app">
      <header class="app-header">
        <div class="container">
          <h1>🕐 Cron Expression Visualizer</h1>
          <p>A comprehensive tool for understanding and generating cron expressions and recurrence patterns</p>
        </div>
      </header>
      
      <main class="main-content">
        <div class="container">
          <section class="section">
            <h2>📋 Task 1: Cron Expression Visualizer</h2>
            <p class="section-description">
              Enter a cron expression to see how it's parsed into individual components. 
              The tool supports standard cron format with 6 fields: Seconds, Minutes, Hours, Days, Month, Day of Week.
            </p>
            <app-cron-expression-evaluator></app-cron-expression-evaluator>
          </section>
          
          <section class="section">
            <h2>🔄 Task 2: Recurrence Pattern Generator</h2>
            <p class="section-description">
              Create human-readable descriptions for common scheduling patterns. 
              Choose from Daily, Weekly, or Monthly patterns with customizable options.
            </p>
            <app-recurrence-pattern-generator></app-recurrence-pattern-generator>
          </section>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .app {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .app-header {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 2rem 0;
      text-align: center;
      color: white;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .app-header h1 {
      margin: 0 0 0.5rem 0;
      font-size: 2.5rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .app-header p {
      margin: 0;
      font-size: 1.1rem;
      opacity: 0.9;
      max-width: 600px;
      margin: 0 auto;
    }
    
    .main-content {
      padding: 3rem 0;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    
    .section {
      margin-bottom: 3rem;
    }
    
    .section h2 {
      color: white;
      font-size: 1.8rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .section-description {
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 1.5rem;
      font-size: 1rem;
      line-height: 1.6;
    }
    
    @media (max-width: 768px) {
      .container {
        padding: 0 1rem;
      }
      
      .app-header h1 {
        font-size: 2rem;
      }
      
      .section h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class AppComponent {
  title = 'cron_angular';
}
