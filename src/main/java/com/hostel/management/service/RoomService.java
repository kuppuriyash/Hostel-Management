package com.hostel.management.service;

import com.hostel.management.entity.Room;
import com.hostel.management.entity.RoomStatus;
import com.hostel.management.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public List<Room> getAvailableRooms() {
        return roomRepository.findByStatus(RoomStatus.AVAILABLE);
    }

    public Optional<Room> getRoomById(Long id) {
        return roomRepository.findById(id);
    }

    public Room saveRoom(Room room) {
        return roomRepository.save(room);
    }

    public long getTotalRoomsCount() {
        return roomRepository.count();
    }

    public long getOccupiedRoomsCount() {
        return roomRepository.countByStatus(RoomStatus.OCCUPIED);
    }

    public long getAvailableRoomsCount() {
        return roomRepository.countByStatus(RoomStatus.AVAILABLE);
    }
    
    public void updateRoomStatus(Long id, RoomStatus status) {
        Optional<Room> roomOpt = roomRepository.findById(id);
        if(roomOpt.isPresent()) {
            Room room = roomOpt.get();
            room.setStatus(status);
            roomRepository.save(room);
        }
    }
}
