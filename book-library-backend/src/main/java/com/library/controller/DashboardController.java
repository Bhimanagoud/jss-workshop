package com.library.controller;
import com.library.entity.*;
import com.library.repository.*;
import com.library.service.*;
import com.library.controller.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin
public class DashboardController {

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AssignmentRepository assignmentRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @GetMapping("/stats")
    public Map<String, Long> getDashboardStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("bookCount", bookRepository.count());
        stats.put("studentCount", studentRepository.count());
        stats.put("assignmentCount", assignmentRepository.count());
        stats.put("notificationCount", notificationRepository.count());
        return stats;
    }
}
