import { Component } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './app.component.html'
})
export class AppComponent {
  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { display: true } }
  };

  public barChartType: ChartConfiguration['type'] = 'bar';

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['2006', '2007', '2008', '2009', '2010'],
    datasets: [
      { data: [65, 59, 80, 81, 56], label: 'Série A' },
      { data: [28, 48, 40, 19, 86], label: 'Série B' }
    ]
  };
}
