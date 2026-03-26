import React from "react";
import { Student } from "@/types";
import { Button } from "./ui/Button";

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
}

export function StudentCard({ student, onEdit, onDelete }: StudentCardProps) {
  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
            {student.name}
          </h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
            {student.course}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Age: {student.age}
          </span>
          <span className="text-xs text-slate-400 mt-1" title={new Date(student.createdAt).toLocaleString()}>
            Added {new Date(student.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="flex gap-2 justify-end mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/50">
        <Button 
          variant="secondary" 
          onClick={() => onEdit(student)}
          className="!px-3 !py-1.5 text-sm"
        >
          Edit
        </Button>
        <Button 
          variant="danger" 
          onClick={() => {
            if (confirm("Are you sure you want to delete this student?")) {
              onDelete(student.id);
            }
          }}
          className="!px-3 !py-1.5 text-sm"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
