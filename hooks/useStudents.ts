"use client";

import { useState, useEffect } from "react";
import { Student } from "@/types";

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("students");
      if (stored) {
        setStudents(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse students from localStorage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage whenever students array changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, isLoaded]);

  const addStudent = (studentData: Omit<Student, "id" | "createdAt">) => {
    const newStudent: Student = {
      ...studentData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (id: string, updatedData: Partial<Student>) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, ...updatedData } : student
      )
    );
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  return {
    students,
    isLoaded,
    addStudent,
    updateStudent,
    deleteStudent,
  };
}
