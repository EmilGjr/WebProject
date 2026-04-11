package com.example.demo;
import java.io.*;
import java.math.BigDecimal; // Задължително добави това!
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

class ShoppingCart {
    private ArrayList<Product> shCart = new ArrayList<>();

    public ArrayList<Product> getShCart() { return shCart; }

    // ПРОМЕНЕНО: Вече връщаме BigDecimal вместо double
    public BigDecimal calculateTotal() {
        BigDecimal total = BigDecimal.ZERO;
        for (Product p : shCart) {
            if (p.getPrice() != null) {
                total = total.add(p.getPrice()); // Използваме .add() вместо +
            }
        }
        return total;
    }

    public void chekOut(PrintWriter out) {
        showCart(out);
        out.println("Total Amount: " + calculateTotal() + " лв.");
        out.println("--- Order Confirmed ---");
        out.println("END");
    }

    public void showCart(PrintWriter out) {
        Map<String, Integer> counts = new HashMap<>();
        for (Product p : shCart) {
            counts.put(p.getName(), counts.getOrDefault(p.getName(), 0) + 1);
        }

        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            out.println("Product: " + entry.getKey() + " | Quantity: " + entry.getValue());
        }
    }

    public void addToShoppingCart(Product p) {
        shCart.add(p);
    }

    public void clearCart() {
        shCart.clear();
    }
}