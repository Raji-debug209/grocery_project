package com.grocery.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.entites.Order;
import com.grocery.entites.OrderItem;
import com.grocery.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    /* ================= CREATE ================= */
    public Order saveOrder(Order order) {
        calculateTotal(order);
        return orderRepository.save(order);
    }

    /* ================= READ ALL ================= */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    /* ================= READ BY ID ================= */
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id " + id));
    }

    /* ================= UPDATE ================= */
    public Order updateOrder(Long id, Order updatedOrder) {

        Order existingOrder = getOrderById(id);

        // Replace items list
        existingOrder.setItems(updatedOrder.getItems());

        // Recalculate total
        calculateTotal(existingOrder);

        return orderRepository.save(existingOrder);
    }

    /* ================= DELETE ================= */
    public void deleteOrder(Long id) {
        Order order = getOrderById(id);
        orderRepository.delete(order);
    }

    /* ================= COMMON CALCULATION ================= */
    private void calculateTotal(Order order) {

        double total = 0;

        for (OrderItem item : order.getItems()) {
            item.setSubtotal(item.getPrice() * item.getQuantity());
            total += item.getSubtotal();
        }

        order.setTotalAmount(total);
    }
}
