package com.ecommerce.app.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender emailSender;

    public void sendWelcomeEmail(String to, String name) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("noreply@ecommerce.com");
        message.setTo(to);
        message.setSubject("Bienvenue sur notre site E-commerce");
        message.setText("Bonjour " + name
                + ",\n\nMerci de vous être inscrit sur notre plateforme ! Profitez de nos meilleures offres.\n\nL'équipe E-commerce.");
        try {
            emailSender.send(message);
        } catch (Exception e) {
            System.err.println("Could not send email: " + e.getMessage());
        }
    }

    public void sendOrderConfirmation(String to, String orderId, String total) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("boudhina.ameni1@gmail.com");
        message.setTo(to);
        message.setSubject("Confirmation de commande #" + orderId);
        message.setText("Votre commande a été confirmée !\n\nTotal: " + total + " TND\n\nMerci de votre confiance.");
        try {
            emailSender.send(message);
        } catch (MailException e) {
            e.printStackTrace();
        }
    }
}
