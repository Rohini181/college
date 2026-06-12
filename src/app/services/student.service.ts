
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  students: any[] = [];

  addStudent(student: any) {
    this.students.push(student);
  }

  getStudents() {
    return this.students;
  }

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }

  updateStudent(index: number, student: any) {
    this.students[index] = student;
  }
}