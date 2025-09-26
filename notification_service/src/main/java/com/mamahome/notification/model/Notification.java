package com.mamahome.notification.model;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;

    @Column(name = "is_read") // maps to column 'is_read' in DB
    private boolean read;

    private Long vendorId;

    private LocalDateTime createdAt;

    // Automatically set createdAt when saving
    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
