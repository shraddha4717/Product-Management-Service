package com.mamahome.notification.repository;

import com.mamahome.notification.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    // Fetch notifications by vendorId
    List<Notification> findByVendorId(Long vendorId);
}
