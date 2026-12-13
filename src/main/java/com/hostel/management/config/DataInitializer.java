package com.hostel.management.config;

import com.hostel.management.entity.Role;
import com.hostel.management.entity.Room;
import com.hostel.management.entity.RoomType;
import com.hostel.management.entity.User;
import com.hostel.management.repository.RoomRepository;
import com.hostel.management.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, RoomRepository roomRepository) {
        return args -> {
            if (userRepository.findByEmail("admin@hostel.com").isEmpty()) {
                User admin = new User();
                admin.setName("Hostel Admin");
                admin.setEmail("admin@hostel.com");
                admin.setPassword("admin123");
                admin.setPhoneNumber("1234567890");
                admin.setRole(Role.ADMIN);
                userRepository.save(admin);
                
                System.out.println("Default admin user created: admin@hostel.com / admin123");
            }
            
            if (roomRepository.count() == 0) {
                Room r1 = new Room();
                r1.setRoomNumber("101");
                r1.setRoomType(RoomType.SINGLE);
                r1.setPricePerMonth(new BigDecimal("5000"));
                roomRepository.save(r1);

                Room r2 = new Room();
                r2.setRoomNumber("102");
                r2.setRoomType(RoomType.DOUBLE);
                r2.setPricePerMonth(new BigDecimal("4000"));
                roomRepository.save(r2);

                Room r3 = new Room();
                r3.setRoomNumber("103");
                r3.setRoomType(RoomType.TRIPLE);
                r3.setPricePerMonth(new BigDecimal("3000"));
                roomRepository.save(r3);
                
                System.out.println("Sample rooms created.");
            }
        };
    }
}
