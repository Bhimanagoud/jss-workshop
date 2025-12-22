package com.library.service;
import com.library.entity.*;
import com.library.repository.*;
import com.library.service.*;
import com.library.controller.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationService {
    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private ActivityLogService activityLogService;

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification getNotification(Long id) {
        return notificationRepository.findById(id).orElse(null);
    }

    public Notification saveNotification(Notification notification) {
        boolean isNew = (notification.getId() == null);
        Notification savedNotification = notificationRepository.save(notification);

        String action = isNew ? "CREATED" : "UPDATED";
        activityLogService.logActivity(action, "Notification", "Notification: " + savedNotification.getTitle());

        return savedNotification;
    }

    public void deleteNotification(Long id) {
        notificationRepository.deleteById(id);
        activityLogService.logActivity("DELETED", "Notification", "Deleted notification ID: " + id);
    }
}
