package com.example.HealthApp;
import com.example.HealthApp.model.Doctor;
import com.example.HealthApp.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {
    private final DoctorRepository repo;

    public DataLoader(DoctorRepository repo) { this.repo = repo; }

    @Override
public void run(String... args) throws Exception {
   // DataLoader.java – sample entries with working URLs
repo.save(new Doctor(null, "Aesthetic Heart Dermatology & Cardiology Clinic", "Dermatologist", "Jayanagar", 12, 800, 4.7,
        "https://randomuser.me/api/portraits/women/44.jpg"));

repo.save(new Doctor(null, "Dr. Sheelavathi Natraj", "Dermatologist", "JP Nagar", 21, 800, 4.8,
        "https://randomuser.me/api/portraits/women/68.jpg"));

repo.save(new Doctor(null, "Dr. Rahul Sharma", "Cardiologist", "Indiranagar", 15, 1200, 4.6,
        "https://randomuser.me/api/portraits/men/32.jpg"
                                ));

repo.save(new Doctor(null, "Dr. Priya Singh", "Pediatrician", "Koramangala", 10, 700, 4.9,
        "https://randomuser.me/api/portraits/women/23.jpg"));

repo.save(new Doctor(null, "Dr. Arjun Deshmukh", "Orthopedic", "HSR Layout", 18, 1100, 4.5,
        "https://randomuser.me/api/portraits/men/45.jpg"));

repo.save(new Doctor(null, "Dr. Neha Mehta", "Gynecologist", "Whitefield", 14, 900, 4.8,
        "https://randomuser.me/api/portraits/women/55.jpg"));
}

}
