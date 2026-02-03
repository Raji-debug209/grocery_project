package com.grocery.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grocery.entites.Refund;

@Repository
public interface RefundRepository extends JpaRepository<Refund, Long> {

}