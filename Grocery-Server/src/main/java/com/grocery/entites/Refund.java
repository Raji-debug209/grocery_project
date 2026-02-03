package com.grocery.entites;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Refund {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private Long paymentId;
	private double refundAmount;
	private String refundStatus;
	private String gatewayRefundId;

	public Refund() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Refund(Long id, Long paymentId, double refundAmount, String refundStatus, String gatewayRefundId) {
		super();
		this.id = id;
		this.paymentId = paymentId;
		this.refundAmount = refundAmount;
		this.refundStatus = refundStatus;
		this.gatewayRefundId = gatewayRefundId;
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

	public double getRefundAmount() {
		return refundAmount;
	}

	public void setRefundAmount(double refundAmount) {
		this.refundAmount = refundAmount;
	}

	public String getRefundStatus() {
		return refundStatus;
	}

	public void setRefundStatus(String refundStatus) {
		this.refundStatus = refundStatus;
	}

	public String getGatewayRefundId() {
		return gatewayRefundId;
	}

	public void setGatewayRefundId(String gatewayRefundId) {
		this.gatewayRefundId = gatewayRefundId;
	}

}
