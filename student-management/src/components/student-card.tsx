'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Student } from '@/models/Student';

interface StudentCardProps {
  student: Student;
  index: number;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function StudentCard({ student, index, onEdit, onDelete }: StudentCardProps) {
  // Handle subjects being either an array or a string
  const getSubjectsDisplay = () => {
    if (!student.subjects) return '';
    
    if (Array.isArray(student.subjects)) {
      return student.subjects.join(', ');
    }
    
    // If it's a string, return it as is
    if (typeof student.subjects === 'string') {
      return student.subjects;
    }
    
    return '';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {student.photo ? (
              <img
                src={student.photo.startsWith('data:image/') ? student.photo : `data:image/jpeg;base64,${student.photo}`}
                width="32"
                height="32"
                style={{ borderRadius: "50%" }}
                alt="profile"
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 w-8 h-8 rounded-full flex items-center justify-center">
                {student.name.charAt(0)}
              </span>
            )}
            {student.name}
          </CardTitle>
          <CardDescription>ID: {student.id}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="flex justify-between">
              <span className="text-gray-500">Age:</span>
              <span className="font-medium">{student.age}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-gray-500">Phone:</span>
              <span className="font-medium">{student.phoneNumber}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-gray-500">State:</span>
              <span className="font-medium">{student.state}</span>
            </p>
            {getSubjectsDisplay() && (
              <p className="flex justify-between">
                <span className="text-gray-500">Subjects:</span>
                <span className="font-medium">{getSubjectsDisplay()}</span>
              </p>
            )}
          </div>
          <div className="flex justify-end mt-4 gap-2">
            <Button variant="outline" size="sm" onClick={() => onEdit(student.id)}>
              Edit
            </Button>
            <Button variant="destructive" size="sm" onClick={() => onDelete(student.id)}>
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}