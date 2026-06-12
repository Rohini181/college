import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent implements OnInit {

  students: any[] = [];

  firstName = '';
  lastName = '';
  email = '';
  department = '';

  editIndex = -1;

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.students = this.studentService.getStudents();
  }

  editStudent(index: number) {

    this.editIndex = index;

    this.firstName = this.students[index].firstName;
    this.lastName = this.students[index].lastName;
    this.email = this.students[index].email;
    this.department = this.students[index].department;
  }

  updateStudent() {

    const student = {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      department: this.department
    };

    this.studentService.updateStudent(
      this.editIndex,
      student
    );

    this.clearForm();
  }

  deleteStudent(index: number) {

    this.studentService.deleteStudent(index);

  }

  clearForm() {

    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.department = '';

    this.editIndex = -1;
  }

}