# PrimeFreight WordPress & WooCommerce Integration Guide

This folder contains the necessary files to integrate the PrimeFreight cargo shipment form and tracking system into a WordPress site using the **WPCargo** plugin and **WooCommerce**.

## Contents
1. `functions.php`: Core logic, shortcode registration, and form handling.
2. `shipping-quote.php`: Custom page template for your theme.
3. `style.css`: Custom styling for the cargo form.
4. `INSTALL.md`: Step-by-step installation instructions.

## Key Features
- **[cargo_quote] Shortcode**: A responsive multi-step form for freight inquiries.
- **WPCargo Integration**: Automatically creates a shipment draft in WPCargo upon form submission.
- **WooCommerce Hook**: Adds a "Freight" shipping class logic to the checkout.
- **Zoho Mail Ready**: Configured to send notifications to `info@primefreightcargos.com`.
