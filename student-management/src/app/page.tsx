'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { StudentCard } from '@/components/student-card';
import { StudentForm } from '@/components/student-form';
import { StudentList } from '@/components/student-list';
import { Navigation } from '@/components/navigation';
import { useStudents } from '@/hooks/useStudents';
import { StudentCreateDto } from '@/models/Student';
import ProtectedRoute from '@/components/protected-route';

export default function Home() {
  const { students, loading, error, createStudent, updateStudent, deleteStudent, fetchStudents } = useStudents();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  // Helper function to format subjects for the form
  const formatSubjectsForForm = (subjects: any): string => {
    if (!subjects) return '';
    
    // If it's already a string, return as is
    if (typeof subjects === 'string') {
      return subjects;
    }
    
    // If it's an array, join it
    if (Array.isArray(subjects)) {
      return subjects.join(', ');
    }
    
    // If it's an object, try to convert to string
    if (typeof subjects === 'object') {
      try {
        return Object.values(subjects).join(', ');
      } catch (e) {
        return '';
      }
    }
    
    // Convert anything else to string
    return String(subjects || '');
  };

  // Filter students based on search term
  const filteredStudents = students.filter(student => {
    const term = searchTerm.toLowerCase();
    return (
      student.name.toLowerCase().includes(term) ||
      student.address.toLowerCase().includes(term) ||
      student.state.toLowerCase().includes(term) ||
      student.phoneNumber.includes(term) ||
      (Array.isArray(student.subjects) && student.subjects.some(subject => subject.toLowerCase().includes(term))) ||
      (typeof student.subjects === 'string' && (student.subjects as string).toLowerCase().includes(term))
    );
  });

  const handleAddStudent = async (data: any) => {
    const studentData: StudentCreateDto = {
      name: data.name,
      age: parseInt(data.age),
      address: data.address,
      state: data.state,
      phoneNumber: data.phoneNumber,
      subjects: data.subjects ? data.subjects.split(',').map((s: string) => s.trim()) : [],
      photo: data.photo
    };
    
    const result = await createStudent(studentData);
    if (result) {
      setIsAddDialogOpen(false);
    }
  };

  const handleEditStudent = (student: any) => {
    setEditingStudent(student);
    setIsEditDialogOpen(true);
  };

  const handleUpdateStudent = async (data: any) => {
    if (editingStudent) {
      const result = await updateStudent(editingStudent.id, {
        name: data.name,
        age: parseInt(data.age),
        address: data.address,
        state: data.state,
        phoneNumber: data.phoneNumber,
        subjects: data.subjects ? data.subjects.split(',').map((s: string) => s.trim()) : []
      });
      
      if (result) {
        setIsEditDialogOpen(false);
        setEditingStudent(null);
      }
    }
  };

  const handleDeleteStudent = async (id: number) => {
    await deleteStudent(id);
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
          <Navigation />
          <div className="flex items-center justify-center h-64">
            <p>Loading students...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
          <Navigation />
          <div className="max-w-6xl mx-auto p-4 md:p-8">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error! </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <Navigation />
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto p-4 md:p-8"
        >
          <header className="py-8 text-center">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Student Management System
            </motion.h1>
            <motion.p 
              className="mt-4 text-lg text-gray-600 dark:text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Manage your students with ease
            </motion.p>
            
            <div className="mt-6 flex justify-center gap-4">
              <Button 
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                onClick={() => setViewMode('grid')}
              >
                Grid View
              </Button>
              <Button 
                variant={viewMode === 'list' ? 'default' : 'outline'}
                onClick={() => setViewMode('list')}
              >
                List View
              </Button>
            </div>
          </header>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mb-8 flex flex-col md:flex-row justify-between gap-4"
          >
            <div className="w-full md:w-1/3">
              <div className="relative">
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pr-10"
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Showing {filteredStudents.length} of {students.length} students
              </p>
            </div>
            
            <div className="flex gap-2">
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Add New Student
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Student</DialogTitle>
                    <DialogDescription>
                      Enter the details of the new student here.
                    </DialogDescription>
                  </DialogHeader>
                  <StudentForm 
                    onSubmit={handleAddStudent} 
                    onCancel={() => setIsAddDialogOpen(false)} 
                  />
                </DialogContent>
              </Dialog>
            </div>
          </motion.div>

          {filteredStudents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-center py-12"
            >
              <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
                {searchTerm ? 'No students found matching your search' : 'No students found'}
              </h2>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                {searchTerm ? 'Try adjusting your search terms' : 'Add your first student to get started'}
              </p>
            </motion.div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filteredStudents.map((student, index) => (
                    <StudentCard
                      key={student.id}
                      student={student}
                      index={index}
                      onEdit={() => handleEditStudent(student)}
                      onDelete={handleDeleteStudent}
                    />
                  ))}
                </motion.div>
              ) : (
                <StudentList 
                  onEdit={handleEditStudent} 
                  onDelete={handleDeleteStudent} 
                />
              )}
            </>
          )}
        </motion.div>

        {/* Edit Student Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Student</DialogTitle>
              <DialogDescription>
                Update the student details here.
              </DialogDescription>
            </DialogHeader>
            {editingStudent && (
              <StudentForm 
                initialData={{
                  name: editingStudent.name,
                  age: editingStudent.age.toString(),
                  address: editingStudent.address,
                  state: editingStudent.state,
                  phoneNumber: editingStudent.phoneNumber,
                  subjects: formatSubjectsForForm(editingStudent.subjects),
                  photo: null
                }}
                onSubmit={handleUpdateStudent}
                onCancel={() => {
                  setIsEditDialogOpen(false);
                  setEditingStudent(null);
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  );
}