package com.hostel.management.repository;

import com.hostel.management.entity.Room;
import com.hostel.management.entity.RoomStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByStatus(RoomStatus status);
    long countByStatus(RoomStatus status);
}
