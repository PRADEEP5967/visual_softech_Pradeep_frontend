'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { useStudents } from '@/hooks/useStudents';
import { Student } from '@/models/Student';

interface StudentListProps {
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

export function StudentList({ onEdit, onDelete }: StudentListProps) {
  const { students, loading, error, fetchStudents } = useStudents();

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <p>Loading students...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50 dark:bg-gray-900">
            <TableRow>
              <TableHead className="font-semibold text-gray-700 dark:text-gray-300">Student</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-gray-300">Age</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-gray-300">Contact</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-gray-300">Location</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-gray-300">Subjects</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-gray-300 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200 dark:divide-gray-800">
            {students.map((student) => (
              <TableRow 
                key={student.id} 
                className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                <TableCell className="py-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      {student.photo ? (
                        <img
                          src={student.photo.startsWith('data:image/') ? student.photo : `data:image/jpeg;base64,${student.photo}`}
                          alt={student.name}
                          className="h-10 w-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                        />
                      ) : (
                        <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 h-10 w-10 rounded-full flex items-center justify-center font-medium border-2 border-gray-200 dark:border-gray-700">
                          {student.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{student.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">ID: {student.id}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-gray-900 dark:text-white font-medium">
                  {student.age}
                </TableCell>
                <TableCell>
                  <div className="text-gray-900 dark:text-white">{student.phoneNumber}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-[150px]">
                    {student.address}
                  </div>
                </TableCell>
                <TableCell className="text-gray-900 dark:text-white">
                  {student.state}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {Array.isArray(student.subjects) 
                      ? student.subjects.map((subject: string, index: number) => (
                          <span 
                            key={index} 
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          >
                            {subject}
                          </span>
                        ))
                      : typeof student.subjects === 'string' 
                        ? (student.subjects as string).split(',').map((subject: string, index: number) => (
                            <span 
                              key={index} 
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            >
                              {subject.trim()}
                            </span>
                          ))
                        : ''}
                  </div>
                </TableCell>
                <TableCell className="text-right py-4">
                  <div className="flex justify-end space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => onDelete(student.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {students.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-gray-100 dark:bg-gray-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No students found</h3>
          <p className="text-gray-500 dark:text-gray-400">Get started by adding a new student.</p>
        </div>
      )}
    </div>
  );
}