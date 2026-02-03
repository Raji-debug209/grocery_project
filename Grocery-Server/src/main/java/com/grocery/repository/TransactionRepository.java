package com.grocery.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grocery.entites.PaymentTransaction;
@Repository
public interface TransactionRepository extends JpaRepository<PaymentTransaction, Long> {

}
