package com.hostel.management.service;

import com.hostel.management.entity.Booking;
import com.hostel.management.entity.BookingStatus;
import com.hostel.management.entity.Room;
import com.hostel.management.entity.RoomStatus;
import com.hostel.management.repository.BookingRepository;
import com.hostel.management.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private RoomRepository roomRepository;

    public Booking requestBooking(Booking booking) {
        booking.setStartDate(LocalDate.now());
        booking.setBookingStatus(BookingStatus.PENDING);
        
        // Calculate Total Amount
        BigDecimal totalAmount = booking.getRoom().getPricePerMonth()
                .multiply(BigDecimal.valueOf(booking.getMonthsBooked()));
        booking.setTotalAmount(totalAmount);
        
        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByStartDateDesc(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getPendingBookings() {
        return bookingRepository.findByBookingStatusOrderByStartDateDesc(BookingStatus.PENDING);
    }

    public BigDecimal getTotalRevenue() {
        BigDecimal revenue = bookingRepository.calculateTotalRevenue();
        return revenue != null ? revenue : BigDecimal.ZERO;
    }

    public void confirmBooking(Long bookingId) {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if(bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setBookingStatus(BookingStatus.CONFIRMED);
            
            Room room = booking.getRoom();
            room.setStatus(RoomStatus.OCCUPIED);
            roomRepository.save(room);
            
            bookingRepository.save(booking);
        }
    }

    public void rejectBooking(Long bookingId) {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if(bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setBookingStatus(BookingStatus.REJECTED);
            bookingRepository.save(booking);
        }
    }
}
