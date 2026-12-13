package com.hostel.management.repository;

import com.hostel.management.entity.Booking;
import com.hostel.management.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserIdOrderByStartDateDesc(Long userId);
    List<Booking> findByBookingStatusOrderByStartDateDesc(BookingStatus status);
    
    @Query("SELECT SUM(b.totalAmount) FROM Booking b WHERE b.bookingStatus = 'CONFIRMED'")
    BigDecimal calculateTotalRevenue();
}
