
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  stats = [
    {
      title: 'Total Vehicles',
      value: 128,
      icon: 'bi-truck',
      color: 'cyan',
      change: '+12%'
    },
    {
      title: 'Active Vehicles',
      value: 96,
      icon: 'bi-check-circle',
      color: 'green',
      change: '+8%'
    },
    {
      title: 'Total Drivers',
      value: 54,
      icon: 'bi-people',
      color: 'purple',
      change: '+5%'
    },
    {
      title: 'Monthly Expenses',
      value: '₹4.85L',
      icon: 'bi-wallet2',
      color: 'yellow',
      change: '+10%'
    }
  ];

  vehicleStatus = [
    { name: 'Active', count: 96, percentage: 75, color: 'cyan' },
    { name: 'Maintenance', count: 18, percentage: 14, color: 'yellow' },
    { name: 'Inactive', count: 14, percentage: 11, color: 'red' }
  ];

  activities = [
    {
      title: 'Vehicle MH-07-AB-1234 added',
      description: 'New vehicle registered',
      time: '10 minutes ago',
      icon: 'bi-truck'
    },
    {
      title: 'Maintenance completed',
      description: 'JCB maintenance record updated',
      time: '1 hour ago',
      icon: 'bi-tools'
    },
    {
      title: 'Expense recorded',
      description: 'Fuel expense of ₹8,500 added',
      time: '3 hours ago',
      icon: 'bi-wallet2'
    },
    {
      title: 'Driver registered',
      description: 'New driver profile created',
      time: 'Yesterday',
      icon: 'bi-person-plus'
    }
  ];

  monthlyExpenses = [
    { month: 'Jan', amount: 35 },
    { month: 'Feb', amount: 55 },
    { month: 'Mar', amount: 42 },
    { month: 'Apr', amount: 75 },
    { month: 'May', amount: 60 },
    { month: 'Jun', amount: 90 },
    { month: 'Jul', amount: 68 },
    { month: 'Aug', amount: 82 }
  ];
}
