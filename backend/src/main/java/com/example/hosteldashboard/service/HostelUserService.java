package com.example.hosteldashboard.service;

import com.example.hosteldashboard.model.HostelUser;
import com.example.hosteldashboard.model.PaymentStatus;
import com.example.hosteldashboard.repository.HostelUserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HostelUserService {

    private final HostelUserRepository repository;

    public HostelUserService(HostelUserRepository repository) {
        this.repository = repository;
    }

    public List<HostelUser> getAllUsers() {
        return repository.findAll();
    }

    public HostelUser createUser(HostelUser user) {
        return repository.save(user);
    }

    public void deleteUser(Long id) {
        repository.deleteById(id);
    }

    public HostelUser updatePaymentStatus(Long id, PaymentStatus paymentStatus) {
        return repository.findById(id)
                .map(user -> {
                    user.setPaymentStatus(paymentStatus);
                    return repository.save(user);
                })
                .orElseThrow(() -> new IllegalArgumentException("User not found with id: " + id));
    }
}
