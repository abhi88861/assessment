package com.example.HealthApp.repository;
import com.example.HealthApp.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Repository;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    Page<Doctor> findByLocationAndSpecialization(String location, String specialization, Pageable pageable);

    
}
