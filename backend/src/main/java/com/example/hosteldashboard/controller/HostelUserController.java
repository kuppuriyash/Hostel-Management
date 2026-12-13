package com.example.hosteldashboard.controller;

import com.example.hosteldashboard.model.HostelUser;
import com.example.hosteldashboard.model.PaymentStatus;
import com.example.hosteldashboard.service.HostelUserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class HostelUserController {

    private final HostelUserService service;

    public HostelUserController(HostelUserService service) {
        this.service = service;
    }

    @GetMapping
    public List<HostelUser> getUsers() {
        return service.getAllUsers();
    }

    @PostMapping
    public ResponseEntity<HostelUser> createUser(@Valid @RequestBody HostelUser user) {
        HostelUser created = service.createUser(user);
        return ResponseEntity.ok(created);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        service.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/payment-status")
    public ResponseEntity<HostelUser> updatePaymentStatus(
            @PathVariable Long id,
            @RequestParam PaymentStatus status
    ) {
        HostelUser updated = service.updatePaymentStatus(id, status);
        return ResponseEntity.ok(updated);
    }
}
