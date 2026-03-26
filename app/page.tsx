"use client";

import { useState, useMemo, useEffect } from "react";
import { useStudents } from "@/hooks/useStudents";
import { StudentList } from "@/components/StudentList";
import { StudentForm } from "@/components/StudentForm";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Student } from "@/types";

type SortOption = "name-asc" | "name-desc" | "age-asc" | "age-desc" | "date-desc";

export default function Home() {
  const { students, isLoaded, addStudent, updateStudent, deleteStudent } = useStudents();
  
  const [search, setSearch] = useState("");
  const [sortParam, setSortParam] = useState<SortOption>("date-desc");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Show toast notification
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000); // clear after 3s
  };

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (student: Student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
  };

  const handleFormSubmit = (data: Omit<Student, "id" | "createdAt">) => {
    if (editingStudent) {
      updateStudent(editingStudent.id, data);
      showToast("Student updated successfully!");
    } else {
      addStudent(data);
      showToast("Student added successfully!");
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    deleteStudent(id);
    showToast("Student removed.");
  };

  // Memoize the filtered and sorted list
  const displayStudents = useMemo(() => {
    // 1. Filter
    const filtered = students.filter(
      (s: Student) => 
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.course.toLowerCase().includes(search.toLowerCase())
    );

    // 2. Sort
    return filtered.sort((a: Student, b: Student) => {
      switch (sortParam) {
        case "name-asc": return a.name.localeCompare(b.name);
        case "name-desc": return b.name.localeCompare(a.name);
        case "age-asc": return a.age - b.age;
        case "age-desc": return b.age - a.age;
        case "date-desc": 
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
  }, [students, search, sortParam]);


  if (!isLoaded) {
    // Hydration mismatch prevention / Loading state
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom flex justify-between gap-4 p-4 shadow-xl border border-green-200 bg-white dark:bg-slate-800 rounded-xl max-w-sm">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Student Directory
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage your students easily and locally.
          </p>
        </div>
        
        <Button onClick={handleOpenAddModal} className="w-full sm:w-auto shrink-0 shadow-lg shadow-indigo-500/30">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Student
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-4 items-center transition-colors duration-300">
        <div className="w-full">
          <Input 
            placeholder="Search by name or course..." 
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="w-full md:w-48 shrink-0 relative">
          <select 
            value={sortParam}
            onChange={(e) => setSortParam(e.target.value as SortOption)}
            className="w-full appearance-none pl-4 pr-10 py-2 bg-white dark:bg-slate-800 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-600"
          >
            <option value="date-desc">Newest First</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="age-asc">Age (Youngest)</option>
            <option value="age-desc">Age (Oldest)</option>
          </select>
          <svg className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Student List Grid */}
      <StudentList 
        students={displayStudents} 
        onEdit={handleOpenEditModal} 
        onDelete={handleDelete}
      />

      {/* Add / Edit Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        title={editingStudent ? "Edit Student" : "Add New Student"}
      >
        <StudentForm 
          initialData={editingStudent} 
          onSubmit={handleFormSubmit} 
          onCancel={handleCloseModal} 
        />
      </Modal>

    </div>
  );
}
