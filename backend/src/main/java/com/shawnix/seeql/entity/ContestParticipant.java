package com.shawnix.seeql.entity;

import com.shawnix.seeql.enums.ParticipantStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
    name = "contest_participant",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_contest_participant", columnNames = {"contest_id", "user_id"})
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContestParticipant extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "contest_id", nullable = false)
    private Contest contest;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    @Builder.Default
    private ParticipantStatus status = ParticipantStatus.REGISTERED;
}

