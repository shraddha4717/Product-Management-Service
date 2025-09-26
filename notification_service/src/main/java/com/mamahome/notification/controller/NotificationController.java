package com.mamahome.notification.controller;

import com.mamahome.notification.model.Notification;
import com.mamahome.notification.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")  // Allow all origins for frontend
@RequestMapping("/notifications")
public class NotificationController {

    @Autowired
    private NotificationService service;

    @PostMapping
    public Notification createNotification(@RequestBody Notification notification) {
        return service.createNotification(notification);
    }

    @GetMapping("/vendor/{vendorId}")
    public List<Notification> getNotificationsByVendor(@PathVariable Long vendorId) {
        return service.getNotificationsByVendor(vendorId);
    }

    @PutMapping("/{id}/read")
    public Notification markAsRead(@PathVariable Long id) {
        return service.markAsRead(id);
    }
}
