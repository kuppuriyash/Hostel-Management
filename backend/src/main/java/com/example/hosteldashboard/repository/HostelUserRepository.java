package com.example.hosteldashboard.repository;

import com.example.hosteldashboard.model.HostelUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HostelUserRepository extends JpaRepository<HostelUser, Long> {
}
