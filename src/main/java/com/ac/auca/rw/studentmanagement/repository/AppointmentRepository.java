package com.ac.auca.rw.studentmanagement.repository;

import com.ac.auca.rw.studentmanagement.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {}
