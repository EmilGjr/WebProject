package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // ПОПРАВЕНО: Специфициране на JSON UTF-8 за правилно показване на кирилица
    @GetMapping(value = "", produces = MediaType.APPLICATION_JSON_VALUE + ";charset=UTF-8")
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE + ";charset=UTF-8")
    public ResponseEntity<Product> getProductById(@PathVariable int id) {
        return productRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/reduce-stock")
    public ResponseEntity<?> reduceStock(@PathVariable int id, @RequestBody Map<String, Object> request) {
        try {
            Object qtyObj = request.get("quantity");
            Object styleObj = request.get("styleName");

            if (qtyObj == null || styleObj == null) {
                return ResponseEntity.status(400).body(Map.of("error", "Missing quantity or styleName"));
            }

            int amountToReduce = Integer.parseInt(qtyObj.toString());
            String styleRequested = styleObj.toString();

            Product product = productRepository.findById(id).orElse(null);
            if (product == null) return ResponseEntity.status(404).body(Map.of("error", "Product not found"));

            ProductStyle targetStyle = null;
            if (product.getStyles() != null) {
                for (ProductStyle s : product.getStyles()) {
                    if (s.getStyleName().equalsIgnoreCase(styleRequested)) {
                        targetStyle = s;
                        break;
                    }
                }
            }

            if (targetStyle == null) {
                return ResponseEntity.status(400).body(Map.of("error", "Style not found"));
            }

            if (targetStyle.getStock() < amountToReduce) {
                return ResponseEntity.status(400).body(Map.of("error", "Not enough stock"));
            }

            targetStyle.setStock(targetStyle.getStock() - amountToReduce);
            productRepository.save(product);

            return ResponseEntity.ok(product);

        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Internal server error: " + e.getMessage()));
        }
    }
}