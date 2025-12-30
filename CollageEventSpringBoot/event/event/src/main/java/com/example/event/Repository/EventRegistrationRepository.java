package com.example.event.Repository;

import java.util.Optional;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.event.Entity.EventRegistration;

@Repository
public interface EventRegistrationRepository extends JpaRepository<EventRegistration, Long> {

    // Find a registration by user's email (useful for sending email)
    Optional<EventRegistration> findByEmail(String email);

    // Optional: find all registrations for a specific event
    List<EventRegistration> findByEventId(Long eventId);
}
