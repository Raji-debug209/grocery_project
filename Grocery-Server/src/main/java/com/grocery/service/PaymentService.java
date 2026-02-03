package com.grocery.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.entites.Payment;
import com.grocery.entites.PaymentTransaction;
import com.grocery.entites.Refund;
import com.grocery.repository.PaymentRepository;
import com.grocery.repository.RefundRepository;
import com.grocery.repository.TransactionRepository;

@Service
public class PaymentService {

	@Autowired
	private PaymentRepository paymentRepository;

	@Autowired
	private TransactionRepository paymentTransactionRepository;

	@Autowired
	private RefundRepository refundRepository;

	// CREATE PAYMENT
	public Payment createPayment(Long orderId, double amount, String method, String gateway) {

		Payment payment = new Payment();
		payment.setOrderId(orderId);
		payment.setAmount(amount);
		payment.setPaymentMethod(method);
		payment.setGateway(gateway);
		payment.setPaymentStatus("CREATED");
		payment.setCreatedAt(LocalDateTime.now());

		return paymentRepository.save(payment);
	}

	// PAYMENT SUCCESS
	public void paymentSuccess(Long paymentId, String txnId, String gatewayOrderId, String response) {

		Payment payment = paymentRepository.findById(paymentId)
				.orElseThrow(() -> new RuntimeException("Payment not found"));

		payment.setPaymentStatus("SUCCESS");
		payment.setUpdatedAt(LocalDateTime.now());
		paymentRepository.save(payment);

		PaymentTransaction txn = new PaymentTransaction();
		txn.setPaymentId(paymentId);
		txn.setGatewayTransactionId(txnId);
		txn.setGatewayOrderId(gatewayOrderId);
		txn.setStatus("SUCCESS");
		txn.setRawResponse(response);

		paymentTransactionRepository.save(txn);
	}

	// PAYMENT FAILED
	public void paymentFailed(Long paymentId) {

		Payment payment = paymentRepository.findById(paymentId)
				.orElseThrow(() -> new RuntimeException("Payment not found"));

		payment.setPaymentStatus("FAILED");
		paymentRepository.save(payment);
	}

	// REFUND
	public Refund initiateRefund(Long paymentId, double amount) {

		Refund refund = new Refund();
		refund.setPaymentId(paymentId);
		refund.setRefundAmount(amount);
		refund.setRefundStatus("INITIATED");

		return refundRepository.save(refund);
	}

	// GET ALL PAYMENTS
	public List<Payment> getAllPayments() {
		return paymentRepository.findAll();
	}
}
