# Installation Steps for Prime Freight Cargos Integration

Follow these steps to set up the cargo shipment form and tracking on your WordPress site.

## 1. Install Required Plugins
1. Log in to your WordPress Admin.
2. Go to **Plugins > Add New**.
3. Search for and install **WPCargo**.
4. (Optional) Install **WooCommerce** if you need checkout integration.
5. Activate both plugins.

## 2. Add Custom Code
1. Open your theme's folder (usually `/wp-content/themes/your-theme/`).
2. Copy the contents of `functions.php` (from this folder) and paste it at the bottom of your theme's `functions.php`.
3. Upload `pf-cargo-style.css` to your theme's root directory.
4. Upload `shipping-quote.php` to your theme's root directory.

## 3. Create the Quote Page
1. Go to **Pages > Add New**.
2. Title it "Shipping Quote".
3. On the right sidebar, under **Page Attributes**, select the **Template**: "Shipping Quote & Tracking".
4. Publish the page.

## 4. Configure Zoho Mail
1. Ensure your WordPress site is configured to send emails via SMTP (use a plugin like "WP Mail SMTP").
2. Set the "From Email" to `info@primefreightcargos.com`.
3. The code is already configured to send notifications to this address.

## 5. WooCommerce Setup (Optional)
1. Go to **WooCommerce > Settings > Shipping > Shipping Classes**.
2. Add a new class called "Freight" with the slug `freight`.
3. Assign this class to any product that requires freight shipping.

## 6. Testing
1. Visit your new "Shipping Quote" page.
2. Fill out the form and submit.
3. Check your email (`info@primefreightcargos.com`) for the notification.
4. Go to **WPCargo > All Shipments** in WordPress to see the auto-generated shipment draft.
