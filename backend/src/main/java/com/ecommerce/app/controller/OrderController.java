package com.ecommerce.app.controller;

import com.ecommerce.app.dto.OrderItemDto;
import com.ecommerce.app.dto.OrderRequest;
import com.ecommerce.app.model.Order;
import com.ecommerce.app.model.OrderItem;
import com.ecommerce.app.model.Product;
import com.ecommerce.app.model.User;
import com.ecommerce.app.repository.OrderRepository;
import com.ecommerce.app.repository.ProductRepository;
import com.ecommerce.app.repository.UserRepository;
import com.ecommerce.app.security.UserDetailsImpl;
import com.ecommerce.app.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private EmailService emailService;

    @GetMapping
    public List<Order> getUserOrders() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return orderRepository.findByUserId(userDetails.getId());
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody OrderRequest orderRequest) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElseThrow();

        Order order = new Order();
        order.setUser(user);
        
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemDto itemDto : orderRequest.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId()).orElseThrow();
            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(product);
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setOrder(order);
            order.getItems().add(orderItem);
            
            total = total.add(product.getPrice().multiply(new BigDecimal(itemDto.getQuantity())));
        }

        orderRepository.save(order);
        
        // Envoi de l'email de confirmation
        emailService.sendOrderConfirmation(user.getEmail(), order.getId().toString(), total.toString());

        return ResponseEntity.ok("Order created successfully!");
    }
}
