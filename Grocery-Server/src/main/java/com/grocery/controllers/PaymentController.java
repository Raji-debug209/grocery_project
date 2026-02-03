package com.grocery.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.grocery.dtos.PaymentRequest;
import com.grocery.dtos.PaymentSuccessRequest;
import com.grocery.dtos.RefundRequest;
import com.grocery.entites.Payment;
import com.grocery.entites.Refund;
import com.grocery.service.PaymentService;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:5174") // React URL
public class PaymentController {

	@Autowired
	private PaymentService paymentService;

	// CREATE PAYMENT
	@PostMapping("/create")
	public Payment createPayment(@RequestBody PaymentRequest req) {
		return paymentService.createPayment(req.getOrderId(), req.getAmount(), req.getPaymentMethod(),
				req.getGateway());
	}

	// PAYMENT SUCCESS CALLBACK
	@PostMapping("/success")
	public void paymentSuccess(@RequestBody PaymentSuccessRequest req) {
		paymentService.paymentSuccess(req.getPaymentId(), req.getTransactionId(), req.getGatewayOrderId(),
				req.getResponse());
	}

	// REFUND
	@PostMapping("/refund")
	public Refund refund(@RequestBody RefundRequest req) {
		return paymentService.initiateRefund(req.getPaymentId(), req.getAmount());
	}

	// GET ALL PAYMENTS
	@GetMapping("/getAllPayements")
	public List<Payment> getAllPayments() {
		return paymentService.getAllPayments();
	}
}
