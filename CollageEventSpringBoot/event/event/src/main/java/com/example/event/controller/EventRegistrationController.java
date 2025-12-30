package com.example.event.controller;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.event.Entity.EventCreateEntity;
import com.example.event.Entity.EventRegistration;
import com.example.event.Entity.RegesterEntity;
import com.example.event.Repository.EventCreateRepository;
import com.example.event.Repository.RegesterRepository;
import com.example.event.Service.EventRegistrationService;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin("*")
public class EventRegistrationController {

    @Autowired
    private EventRegistrationService service;

    @Autowired
    private EventCreateRepository eventCreateRepository;

    @Autowired
    private RegesterRepository regesterRepository;

    // ------------------------
    // Register for Event
    // ------------------------
    @PostMapping("/{eventId}")
    public ResponseEntity<?> register(@PathVariable Long eventId, @RequestBody EventRegistration registration) {
        try {
            EventRegistration saved = service.register(eventId, registration);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Registration failed: " + e.getMessage());
        }
    }

    // ------------------------
    // Create Event (JSON only)
    // ------------------------
    @PostMapping("/create")
    public EventCreateEntity createEvent(@RequestBody EventCreateEntity event) {
        return service.create(event);
    }

    // ------------------------
    // Create Event with Image (Multipart form-data)
    // ------------------------
    @PostMapping("/create-with-image")
    public ResponseEntity<?> createEventWithImage(
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("category") String category,
            @RequestParam("venue") String venue,
            @RequestParam("organizer") String organizer,
            @RequestParam("date") @DateTimeFormat(pattern = "yyyy-MM-dd") Date date,
            @RequestParam("image") MultipartFile image) {

        try {
            EventCreateEntity event = new EventCreateEntity();
            event.setTitle(title);
            event.setDescription(description);
            event.setCategory(category);
            event.setVenue(venue);
            event.setOrganizer(organizer);
            event.setDate(date);

            EventCreateEntity saved = service.createEventWithImage(event, image);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    // ------------------------
    // Register user (RegesterEntity)
    // ------------------------
    @PostMapping("/regester")
    public RegesterEntity createEvent1(@RequestBody RegesterEntity event) {
        return service.event(event);
    }

    // ------------------------
    // Get all events
    // ------------------------
    @GetMapping("/all")
    public List<EventCreateEntity> getAllEvents() {
        return eventCreateRepository.findAll();
    }

    // ------------------------
    // Update event
    // ------------------------
    @PutMapping("/update/{id}")
    public ResponseEntity<EventCreateEntity> updateEvent(@PathVariable("id") Long id,
            @RequestBody EventCreateEntity updatedEvent) {
        EventCreateEntity event = service.updateEvent(id, updatedEvent);
        return ResponseEntity.ok(event);
    }

    // ------------------------
    // Delete event
    // ------------------------
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Long id) {
        if (!eventCreateRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        eventCreateRepository.deleteById(id);
        return ResponseEntity.ok("Event deleted");
    }

    // ------------------------
    // Login
    // ------------------------
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody RegesterEntity request) {
        Optional<RegesterEntity> userOpt = regesterRepository.findByEmail(request.getEmail());

        if (userOpt.isPresent() && userOpt.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok("Login successful!");
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }
}
