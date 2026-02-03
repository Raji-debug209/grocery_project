package com.grocery.entites;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;

@Entity
public class PaymentTransaction {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private Long paymentId;
	private String gatewayTransactionId;
	private String gatewayOrderId;
	private String status;

	@Lob
	private String rawResponse;

	public PaymentTransaction() {
		super();
		// TODO Auto-generated constructor stub
	}

	public PaymentTransaction(Long id, Long paymentId, String gatewayTransactionId, String gatewayOrderId,
			String status, String rawResponse) {
		super();
		this.id = id;
		this.paymentId = paymentId;
		this.gatewayTransactionId = gatewayTransactionId;
		this.gatewayOrderId = gatewayOrderId;
		this.status = status;
		this.rawResponse = rawResponse;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Long getPaymentId() {
		return paymentId;
	}

	public void setPaymentId(Long paymentId) {
		this.paymentId = paymentId;
	}

	public String getGatewayTransactionId() {
		return gatewayTransactionId;
	}

	public void setGatewayTransactionId(String gatewayTransactionId) {
		this.gatewayTransactionId = gatewayTransactionId;
	}

	public String getGatewayOrderId() {
		return gatewayOrderId;
	}

	public void setGatewayOrderId(String gatewayOrderId) {
		this.gatewayOrderId = gatewayOrderId;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getRawResponse() {
		return rawResponse;
	}

	public void setRawResponse(String rawResponse) {
		this.rawResponse = rawResponse;
	}

}
