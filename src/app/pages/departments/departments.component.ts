
import { Component } from '@angular/core';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class DepartmentsComponent {

  selectedDepartment: string = '';

  submitDepartment() {

    if (this.selectedDepartment) {

      alert(
        'Department Selected: ' +
        this.selectedDepartment
      );

    } else {

      alert(
        'Please select a department'
      );

    }

  }

}