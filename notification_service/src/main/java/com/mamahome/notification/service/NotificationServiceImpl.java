package com.mamahome.notification.service;

import com.mamahome.notification.model.Notification;
import com.mamahome.notification.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository repository;

    @Override
    public Notification createNotification(Notification notification) {
        return repository.save(notification);
    }

    @Override
    public List<Notification> getNotificationsByVendor(Long vendorId) {
        List<Notification> notifications = repository.findByVendorId(vendorId);
        if (notifications == null || notifications.isEmpty()) {
            // return empty list instead of null to avoid 500 errors
            return Collections.emptyList();
        }
        return notifications;
    }

    @Override
    public Notification markAsRead(Long id) {
        Optional<Notification> opt = repository.findById(id);
        if (opt.isPresent()) {
            Notification notification = opt.get();
            notification.setRead(true); // assuming you have a 'read' boolean field
            return repository.save(notification);
        }
        return null;
    }
}
