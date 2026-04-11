package com.example.demo;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
import jakarta.persistence.*;
import java.io.Serializable;
import java.util.List;
import java.util.stream.Collectors;

@Entity
@Table(name = "products")
public class Product implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private BigDecimal price;
    private String description;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<ProductStyle> styles;

    // ПОПРАВЕНО: Добавена анотация @ManyToOne и връзка с категорията
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "category_id")
    @JsonIgnore // Игнорираме пълния обект, за да избегнем 500 грешка при цикличност
    private Category category;

    public Product() {}

    // ПОПРАВЕНО: Този метод казва на JSON-а да прати "category": "Neon"
    @JsonProperty("category")
    public String getCategoryName() {
        return (category != null) ? category.getName() : "Uncategorized";
    }

    public List<ProductStyle> getStyles() {
        return styles;
    }

    public void setStyles(List<ProductStyle> styles) {
        this.styles = styles;
    }

    public List<String> getImages() {
        if (styles == null) return List.of();
        return styles.stream().map(ProductStyle::getImageUrl).collect(Collectors.toList());
    }

    public String getStock() {
        if (styles == null) return "0,0,0";
        return styles.stream()
                .map(s -> String.valueOf(s.getStock()))
                .collect(Collectors.joining(","));
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    // Гетър и сетър за самия обект категория (за вътрешна употреба)
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
}