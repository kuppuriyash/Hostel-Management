package com.hostel.management.controller;

import com.hostel.management.entity.Role;
import com.hostel.management.entity.Room;
import com.hostel.management.entity.User;
import com.hostel.management.service.BookingService;
import com.hostel.management.service.RoomService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private RoomService roomService;

    @Autowired
    private BookingService bookingService;

    private boolean isAdmin(HttpSession session) {
        User user = (User) session.getAttribute("loggedInUser");
        return user != null && user.getRole() == Role.ADMIN;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard(HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRooms", roomService.getTotalRoomsCount());
        stats.put("occupiedRooms", roomService.getOccupiedRoomsCount());
        stats.put("availableRooms", roomService.getAvailableRoomsCount());
        stats.put("totalRevenue", bookingService.getTotalRevenue());

        return ResponseEntity.ok(stats);
    }

    @PostMapping("/rooms")
    public ResponseEntity<?> addRoom(@RequestBody Room room, HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        try {
            Room savedRoom = roomService.saveRoom(room);
            return ResponseEntity.ok(savedRoom);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Error adding room. Room number may already exist."));
        }
    }

    @GetMapping("/rooms")
    public ResponseEntity<?> viewRooms(HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        return ResponseEntity.ok(roomService.getAllRooms());
    }

    @GetMapping("/bookings")
    public ResponseEntity<?> viewBookings(HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    @GetMapping("/bookings/pending")
    public ResponseEntity<?> viewPendingBookings(HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        return ResponseEntity.ok(bookingService.getPendingBookings());
    }

    @PostMapping("/bookings/{id}/confirm")
    public ResponseEntity<?> confirmBooking(@PathVariable Long id, HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        bookingService.confirmBooking(id);
        return ResponseEntity.ok(Map.of("message", "Booking confirmed successfully!"));
    }

    @PostMapping("/bookings/{id}/reject")
    public ResponseEntity<?> rejectBooking(@PathVariable Long id, HttpSession session) {
        if (!isAdmin(session)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Unauthorized"));
        bookingService.rejectBooking(id);
        return ResponseEntity.ok(Map.of("message", "Booking rejected!"));
    }
}
