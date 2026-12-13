package com.hostel.management.controller;

import com.hostel.management.entity.Booking;
import com.hostel.management.entity.Role;
import com.hostel.management.entity.Room;
import com.hostel.management.entity.RoomStatus;
import com.hostel.management.entity.User;
import com.hostel.management.service.BookingService;
import com.hostel.management.service.RoomService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private RoomService roomService;

    @Autowired
    private BookingService bookingService;

    private boolean isUser(HttpSession session) {
        User user = (User) session.getAttribute("loggedInUser");
        return user != null && user.getRole() == Role.USER;
    }

    @GetMapping("/rooms")
    public ResponseEntity<?> availableRooms(HttpSession session) {
        if (!isUser(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        return ResponseEntity.ok(roomService.getAvailableRooms());
    }

    @GetMapping("/rooms/{roomId}")
    public ResponseEntity<?> getRoom(@PathVariable Long roomId, HttpSession session) {
        if (!isUser(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        
        Optional<Room> roomOpt = roomService.getRoomById(roomId);
        if (roomOpt.isEmpty() || roomOpt.get().getStatus() != RoomStatus.AVAILABLE) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Room is not available for booking."));
        }
        return ResponseEntity.ok(roomOpt.get());
    }

    @PostMapping("/book/{roomId}")
    public ResponseEntity<?> submitBooking(@PathVariable Long roomId, @RequestBody Booking booking, HttpSession session) {
        if (!isUser(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        
        if (booking.getMonthsBooked() == null || booking.getMonthsBooked() < 1) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Minimum booking duration is 1 month."));
        }
        if (booking.getPhoneNumber() == null || booking.getPhoneNumber().trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Phone number is required."));
        }

        Optional<Room> roomOpt = roomService.getRoomById(roomId);
        if (roomOpt.isEmpty() || roomOpt.get().getStatus() != RoomStatus.AVAILABLE) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Room is no longer available."));
        }

        User user = (User) session.getAttribute("loggedInUser");
        booking.setUser(user);
        booking.setRoom(roomOpt.get());
        
        bookingService.requestBooking(booking);
        
        return ResponseEntity.ok(Map.of("message", "Booking request submitted successfully! Admin will contact you."));
    }

    @GetMapping("/bookings")
    public ResponseEntity<?> userBookings(HttpSession session) {
        if (!isUser(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        User user = (User) session.getAttribute("loggedInUser");
        return ResponseEntity.ok(bookingService.getUserBookings(user.getId()));
    }
}
