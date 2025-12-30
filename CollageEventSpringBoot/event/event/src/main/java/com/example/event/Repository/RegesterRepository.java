package com.example.event.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.event.Entity.RegesterEntity;

@Repository
public interface RegesterRepository extends JpaRepository<RegesterEntity, Long> {

	Optional<RegesterEntity> findByEmail(String email);
	// You can add custom queries here later
}
