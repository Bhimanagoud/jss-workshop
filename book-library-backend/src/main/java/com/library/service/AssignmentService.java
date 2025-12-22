package com.library.service;
import com.library.entity.*;
import com.library.repository.*;
import com.library.service.*;
import com.library.controller.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AssignmentService {
    @Autowired
    private AssignmentRepository assignmentRepository;

    @Autowired
    private ActivityLogService activityLogService;

    public List<Assignment> getAllAssignments() {
        return assignmentRepository.findAll();
    }

    public Assignment getAssignment(Long id) {
        return assignmentRepository.findById(id).orElse(null);
    }

    public Assignment saveAssignment(Assignment assignment) {
        boolean isNew = (assignment.getId() == null);
        Assignment savedAssignment = assignmentRepository.save(assignment);

        String action = isNew ? "CREATED" : "UPDATED";
        activityLogService.logActivity(action, "Assignment", "Assignment: " + savedAssignment.getTitle());

        return savedAssignment;
    }

    public void deleteAssignment(Long id) {
        assignmentRepository.deleteById(id);
        activityLogService.logActivity("DELETED", "Assignment", "Deleted assignment ID: " + id);
    }
}
