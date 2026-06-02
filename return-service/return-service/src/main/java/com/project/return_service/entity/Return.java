package com.project.return_service.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "returns")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Return {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer orderId;
    private Integer userId;
    private String reason;
    @Column(name = "returned_on", updatable = false)
    private LocalDateTime returnedOn;

    @PrePersist
    public void prePersist() {
        this.returnedOn = LocalDateTime.now();
    }
}