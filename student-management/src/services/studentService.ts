import { Student, StudentCreateDto, StudentUpdateDto } from '../models/Student';
import { StudentPhoto } from '../models/StudentPhoto';
import { studentApi } from './studentApi';

class StudentService {
  async getAllStudents(): Promise<Student[]> {
    try {
      const students = await studentApi.getStudents();
      return students;
    } catch (error) {
      throw new Error('Failed to fetch students');
    }
  }

  async getStudentById(id: number): Promise<Student> {
    try {
      const student = await studentApi.getStudentById(id);
      return student;
    } catch (error) {
      throw new Error('Failed to fetch student');
    }
  }

  async createStudent(studentData: StudentCreateDto): Promise<Student> {
    try {
      const formData = new FormData();
      formData.append('Name', studentData.name);
      formData.append('Age', studentData.age.toString());
      formData.append('Address', studentData.address);
      formData.append('State', studentData.state);
      formData.append('PhoneNumber', studentData.phoneNumber);
      
      if (studentData.subjects && studentData.subjects.length > 0) {
        formData.append('Subjects', studentData.subjects.join(','));
      }
      
      if (studentData.photo) {
        formData.append('Photo', studentData.photo);
      }

      const student = await studentApi.createStudent(formData);
      return student;
    } catch (error) {
      throw new Error('Failed to create student');
    }
  }

  async updateStudent(id: number, studentData: StudentUpdateDto): Promise<Student> {
    try {
      const formData = new FormData();
      
      if (studentData.name !== undefined) {
        formData.append('Name', studentData.name);
      }
      
      if (studentData.age !== undefined) {
        formData.append('Age', studentData.age.toString());
      }
      
      if (studentData.address !== undefined) {
        formData.append('Address', studentData.address);
      }
      
      if (studentData.state !== undefined) {
        formData.append('State', studentData.state);
      }
      
      if (studentData.phoneNumber !== undefined) {
        formData.append('PhoneNumber', studentData.phoneNumber);
      }
      
      if (studentData.subjects !== undefined && studentData.subjects.length > 0) {
        formData.append('Subjects', studentData.subjects.join(','));
      }

      const student = await studentApi.updateStudent(id, formData);
      return student;
    } catch (error) {
      throw new Error('Failed to update student');
    }
  }

  async deleteStudent(id: number): Promise<void> {
    try {
      await studentApi.deleteStudent(id);
      // No need to return anything for successful deletion
    } catch (error) {
      throw new Error('Failed to delete student');
    }
  }

  async uploadStudentPhoto(studentId: number, file: File): Promise<StudentPhoto> {
    try {
      const photo = await studentApi.uploadStudentPhoto(studentId, file);
      return photo;
    } catch (error) {
      throw new Error('Failed to upload photo');
    }
  }

  async deleteStudentPhoto(studentId: number, photoId: number): Promise<void> {
    try {
      await studentApi.deleteStudentPhoto(studentId, photoId);
    } catch (error) {
      throw new Error('Failed to delete photo');
    }
  }
}

const studentService = new StudentService();
export default studentService;