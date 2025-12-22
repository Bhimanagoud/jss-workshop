package com.library.service;
import com.library.entity.*;
import com.library.repository.*;
import com.library.service.*;
import com.library.controller.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ActivityLogService activityLogService;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudent(Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    public Student saveStudent(Student student) {
        boolean isNew = (student.getId() == null);
        Student savedStudent = studentRepository.save(student);

        String action = isNew ? "CREATED" : "UPDATED";
        activityLogService.logActivity(action, "Student", "Student: " + savedStudent.getName());

        return savedStudent;
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
        activityLogService.logActivity("DELETED", "Student", "Deleted student ID: " + id);
    }
}
