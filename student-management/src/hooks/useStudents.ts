import { useState, useEffect, useCallback } from 'react';
import studentService from '@/services/studentService';
import { Student, StudentCreateDto, StudentUpdateDto } from '@/models/Student';
import { StudentPhoto } from '@/models/StudentPhoto';

export const useStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const data = await studentService.getAllStudents();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  }, []);

  const getStudentById = async (id: number): Promise<Student | null> => {
    try {
      const student = await studentService.getStudentById(id);
      return student;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch student');
      return null;
    }
  };

  const createStudent = async (studentData: StudentCreateDto): Promise<Student | null> => {
    try {
      const newStudent = await studentService.createStudent(studentData);
      setStudents(prev => [...prev, newStudent]);
      return newStudent;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create student');
      return null;
    }
  };

  const updateStudent = async (id: number, studentData: StudentUpdateDto): Promise<Student | null> => {
    try {
      const updatedStudent = await studentService.updateStudent(id, studentData);
      setStudents(prev => prev.map(student => student.id === id ? updatedStudent : student));
      return updatedStudent;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update student');
      return null;
    }
  };

  const deleteStudent = async (id: number): Promise<boolean> => {
    try {
      await studentService.deleteStudent(id);
      setStudents(prev => prev.filter(student => student.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete student');
      return false;
    }
  };

  const uploadStudentPhoto = async (studentId: number, file: File): Promise<StudentPhoto | null> => {
    try {
      const photo = await studentService.uploadStudentPhoto(studentId, file);
      // Update the student with the new photo
      setStudents(prev => prev.map(student => {
        if (student.id === studentId) {
          return {
            ...student,
            photos: [...(student.photos || []), photo]
          };
        }
        return student;
      }));
      return photo;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload photo');
      return null;
    }
  };

  const deleteStudentPhoto = async (studentId: number, photoId: number): Promise<boolean> => {
    try {
      await studentService.deleteStudentPhoto(studentId, photoId);
      // Remove the photo from the student
      setStudents(prev => prev.map(student => {
        if (student.id === studentId) {
          return {
            ...student,
            photos: (student.photos || []).filter((photo: StudentPhoto) => photo.id !== photoId)
          };
        }
        return student;
      }));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete photo');
      return false;
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  return {
    students,
    loading,
    error,
    fetchStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    uploadStudentPhoto,
    deleteStudentPhoto,
  };
};