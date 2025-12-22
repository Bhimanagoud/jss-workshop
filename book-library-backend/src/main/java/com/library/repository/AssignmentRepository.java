package com.library.repository;
import com.library.entity.*;
import com.library.repository.*;
import com.library.service.*;
import com.library.controller.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
}
