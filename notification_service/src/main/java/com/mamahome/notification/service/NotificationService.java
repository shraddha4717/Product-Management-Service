package com.mamahome.notification.service;

import com.mamahome.notification.model.Notification;

import java.util.List;

public interface NotificationService {
    Notification createNotification(Notification notification);
    List<Notification> getNotificationsByVendor(Long vendorId);
    Notification markAsRead(Long id);
}
