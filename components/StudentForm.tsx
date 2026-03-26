import React, { useState } from "react";
import { Student } from "@/types";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

interface StudentFormProps {
  initialData?: Student | null;
  onSubmit: (data: Omit<Student, "id" | "createdAt">) => void;
  onCancel: () => void;
}

export function StudentForm({ initialData, onSubmit, onCancel }: StudentFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [age, setAge] = useState(initialData?.age?.toString() || "");
  const [course, setCourse] = useState(initialData?.course || "");

  const [errors, setErrors] = useState<{ name?: string; age?: string; course?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!age || isNaN(Number(age)) || Number(age) <= 0) {
      newErrors.age = "Valid age is required.";
    }
    if (!course.trim()) newErrors.course = "Course is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ name: name.trim(), age: Number(age), course: course.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        placeholder="e.g. Jane Doe"
        autoFocus
      />
      
      <Input
        label="Age"
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        error={errors.age}
        placeholder="e.g. 20"
        min="1"
      />
      
      <Input
        label="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        error={errors.course}
        placeholder="e.g. Computer Science"
      />

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
        <Button variant="ghost" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" type="submit">
          {initialData ? "Save Changes" : "Add Student"}
        </Button>
      </div>
    </form>
  );
}
