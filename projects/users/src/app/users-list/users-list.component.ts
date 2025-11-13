import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface User {
  id: string;
  name: string;
  role: string;
  lastLogin: string;
}

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],
  standalone: false
})
export class UsersListComponent implements OnInit {
  users: User[] = [];
  loading = true;
  showCreateForm = false;
  newUser = {
    name: '',
    role: '',
    lastLogin: new Date().toISOString()
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<User[]>('http://localhost:3000/users')
      .subscribe({
        next: (data) => {
          this.users = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading users:', err);
          this.loading = false;
        }
      });
  }

  toggleCreateForm() {
    this.showCreateForm = !this.showCreateForm;
    if (!this.showCreateForm) {
      this.newUser = { name: '', role: '', lastLogin: new Date().toISOString() };
    }
  }

  createUser() {
    if (!this.newUser.name || !this.newUser.role) {
      return;
    }

    this.http.post<User>('http://localhost:3000/users', this.newUser)
      .subscribe({
        next: (user) => {
          this.users.push(user);
          this.toggleCreateForm();
        },
        error: (err) => {
          console.error('Error creating user:', err);
        }
      });
  }

  deleteUser(id: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.http.delete(`http://localhost:3000/users/${id}`)
        .subscribe({
          next: () => {
            this.users = this.users.filter(u => u.id !== id);
          },
          error: (err) => {
            console.error('Error deleting user:', err);
          }
        });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  }
}

