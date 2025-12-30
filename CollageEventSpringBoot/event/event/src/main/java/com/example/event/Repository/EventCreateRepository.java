package com.example.event.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.event.Entity.EventCreateEntity;

public interface EventCreateRepository extends JpaRepository<EventCreateEntity, Long> {

}
