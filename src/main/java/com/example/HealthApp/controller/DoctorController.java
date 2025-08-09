package com.example.HealthApp.controller;

import com.example.HealthApp.model.Doctor;
import com.example.HealthApp.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

    @Autowired
    private DoctorRepository repo;

    @GetMapping
    public Page<Doctor> getDoctors(
        @RequestParam(required = false) String location,
        @RequestParam(required = false) String specialty,
        Pageable pageable
    ) {
        if (location != null && specialty != null) {
            return repo.findByLocationAndSpecialization(location, specialty, pageable);
        } else {
            return repo.findAll(pageable);
        }
    }
}
