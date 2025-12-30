package com.example.event.Service;

import java.io.File;
import java.io.IOException;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.event.Entity.EventCreateEntity;
import com.example.event.Entity.EventRegistration;
import com.example.event.Entity.RegesterEntity;
import com.example.event.Repository.EventCreateRepository;
import com.example.event.Repository.EventRegistrationRepository;
import com.example.event.Repository.RegesterRepository;

@Service
public class EventRegistrationService {

    @Autowired
    private EventRegistrationRepository repository;

    @Autowired
    private EventCreateRepository eventCreateRepository;

    @Autowired
    private RegesterRepository regesterRepository;

    @Autowired
    private JavaMailSender mailSender; // For sending email

    // ------------------------
    // Register for event
    // ------------------------
    public EventRegistration register(Long eventId, EventRegistration registration) {
        registration.setEventId(eventId);

        // Save registration in DB
        EventRegistration saved = repository.save(registration);

        // Send email notification
        sendEmailNotification(saved);

        return saved;
    }

    // ------------------------
    // Send Email Notification
    // ------------------------
    private void sendEmailNotification(EventRegistration registration) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo(registration.getEmail());
            message.setSubject("Event Registration Successful");

            message.setText(
                "Hello " + registration.getName() + ",\n\n" +
                "You have successfully registered for the event!\n\n" +
                "Event ID: " + registration.getEventId() + "\n" +
                "Event Date & Time: " + registration.getEventDate() + "\n\n" +
                "Thank you for participating!\n" +
                "Regards,\nCollege Event Management Team"
            );

            mailSender.send(message);
        } catch (Exception e) {
            System.out.println("Failed to send email: " + e.getMessage());
        }
    }

    // ------------------------
    // Create Event (no image)
    // ------------------------
    public EventCreateEntity create(EventCreateEntity event) {
        return eventCreateRepository.save(event);
    }

    // ------------------------
    // Create Event With Image
    // ------------------------
    public EventCreateEntity createEventWithImage(EventCreateEntity event, MultipartFile image) {

        try {
            if (image != null && !image.isEmpty()) {

                String uploadDir = "C:/event_uploads/";

                File dir = new File(uploadDir);
                if (!dir.exists()) dir.mkdirs(); // create folder

                String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
                File file = new File(uploadDir + fileName);

                image.transferTo(file); // save image

                event.setImage(fileName);
            }

            return eventCreateRepository.save(event);

        } catch (Exception e) {
            throw new RuntimeException("Failed to upload image: " + e.getMessage());
        }
    }
    // ------------------------
    // Register user (RegesterEntity)
    // ------------------------
    public RegesterEntity event(RegesterEntity event) {
        return regesterRepository.save(event);
    }

    // ------------------------
    // Update event
    // ------------------------
    public EventCreateEntity updateEvent(Long id, EventCreateEntity updatedEvent) {
        Optional<EventCreateEntity> optionalEvent = eventCreateRepository.findById(id);

        if (optionalEvent.isPresent()) {
            EventCreateEntity existingEvent = optionalEvent.get();

            existingEvent.setTitle(updatedEvent.getTitle());
            existingEvent.setDescription(updatedEvent.getDescription());
            existingEvent.setCategory(updatedEvent.getCategory());
            existingEvent.setDate(updatedEvent.getDate());
            existingEvent.setVenue(updatedEvent.getVenue());
            existingEvent.setOrganizer(updatedEvent.getOrganizer());

            if (updatedEvent.getImage() != null) {
                existingEvent.setImage(updatedEvent.getImage());
            }

            return eventCreateRepository.save(existingEvent);
        } else {
            throw new RuntimeException("Event not found with id: " + id);
        }
    }
}

