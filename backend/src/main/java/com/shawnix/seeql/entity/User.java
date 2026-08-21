package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User extends BaseEntity {
    @Column
    private String name;

    @Column
    private String email;

    @Column
    private String password;

    @Column(columnDefinition = "TEXT")
    private String avatar;
}
