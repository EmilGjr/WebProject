package com.example.demo;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "product_styles")
public class ProductStyle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "product_id")
    @JsonIgnore // За да не влезе в безкраен цикъл при показване
    private Product product;

    @Column(name = "style_name")
    private String styleName;

    @Column(name = "image_url")
    private String imageUrl;

    private int stock;

    // Гетъри и сетъри
    public String getImageUrl() { return imageUrl; }
    public int getStock() { return stock; }
    public void setStock(int stock) { this.stock = stock; }
    public String getStyleName() { return styleName; }
}