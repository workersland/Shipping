<?php
/**
 * PrimeFreight Logistics - WordPress Integration
 * Place this code in your theme's functions.php file.
 */

// 1. Enqueue WPCargo and Custom Styles
function pf_cargo_enqueue_scripts() {
    wp_enqueue_style('pf-cargo-styles', get_template_directory_uri() . '/pf-cargo-style.css');
}
add_action('wp_enqueue_scripts', 'pf_cargo_enqueue_scripts');

// 2. Shortcode: [cargo_quote]
function pf_cargo_quote_shortcode() {
    ob_start();
    ?>
    <div className="pf-quote-container">
        <form id="pf-cargo-form" method="post" action="">
            <div className="pf-form-section">
                <h3>Shipper (Sender) Details</h3>
                <div className="pf-form-grid">
                    <div className="pf-form-group">
                        <label>Shipper Name *</label>
                        <input type="text" name="pf_shipper_name" required placeholder="Full Name">
                    </div>
                    <div className="pf-form-group">
                        <label>Shipper Phone *</label>
                        <input type="text" name="pf_shipper_phone" required placeholder="+1 123 456 7890">
                    </div>
                    <div className="pf-form-group pf-full-width">
                        <label>Shipper Address *</label>
                        <input type="text" name="pf_shipper_address" required placeholder="Street, City, State, ZIP">
                    </div>
                    <div className="pf-form-group pf-full-width">
                        <label>Shipper Email *</label>
                        <input type="email" name="pf_shipper_email" required placeholder="email@example.com">
                    </div>
                </div>
            </div>

            <div className="pf-form-section">
                <h3>Receiver Details</h3>
                <div className="pf-form-grid">
                    <div className="pf-form-group">
                        <label>Receiver Name *</label>
                        <input type="text" name="pf_receiver_name" required placeholder="Full Name">
                    </div>
                    <div className="pf-form-group">
                        <label>Receiver Phone *</label>
                        <input type="text" name="pf_receiver_phone" required placeholder="+1 123 456 7890">
                    </div>
                    <div className="pf-form-group pf-full-width">
                        <label>Receiver Address *</label>
                        <input type="text" name="pf_receiver_address" required placeholder="Street, City, State, ZIP">
                    </div>
                    <div className="pf-form-group pf-full-width">
                        <label>Receiver Email *</label>
                        <input type="email" name="pf_receiver_email" required placeholder="email@example.com">
                    </div>
                </div>
            </div>

            <div className="pf-form-section">
                <h3>Shipment Information</h3>
                <div className="pf-form-grid">
                    <div className="pf-form-group">
                        <label>Freight Type</label>
                        <select name="pf_type">
                            <option value="Air Freight">Air Freight</option>
                            <option value="Road Freight">Road Freight</option>
                            <option value="Ocean Freight">Ocean Freight</option>
                        </select>
                    </div>
                    <div className="pf-form-group">
                        <label>Weight (kg)</label>
                        <input type="number" name="pf_weight" placeholder="500">
                    </div>
                    <div className="pf-form-group">
                        <label>Quantity (Pieces)</label>
                        <input type="number" name="pf_qty" placeholder="1">
                    </div>
                    <div className="pf-form-group">
                        <label>Dimensions (L x W x H cm)</label>
                        <input type="text" name="pf_dims" placeholder="120x80x100">
                    </div>
                    <div className="pf-form-group pf-full-width">
                        <label>Special Instructions</label>
                        <textarea name="pf_message" rows="4"></textarea>
                    </div>
                </div>
            </div>
            <button type="submit" name="pf_submit_quote" className="pf-submit-btn">Create Shipment & Request Quote</button>
        </form>
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode('cargo_quote', 'pf_cargo_quote_shortcode');

// 3. Form Handler: Create WPCargo Shipment & Send Email
function pf_handle_cargo_submission() {
    if (isset($_POST['pf_submit_quote'])) {
        // Sanitize Shipper
        $s_name    = sanitize_text_field($_POST['pf_shipper_name']);
        $s_phone   = sanitize_text_field($_POST['pf_shipper_phone']);
        $s_address = sanitize_text_field($_POST['pf_shipper_address']);
        $s_email   = sanitize_email($_POST['pf_shipper_email']);
        
        // Sanitize Receiver
        $r_name    = sanitize_text_field($_POST['pf_receiver_name']);
        $r_phone   = sanitize_text_field($_POST['pf_receiver_phone']);
        $r_address = sanitize_text_field($_POST['pf_receiver_address']);
        $r_email   = sanitize_email($_POST['pf_receiver_email']);

        // Sanitize Shipment
        $weight  = sanitize_text_field($_POST['pf_weight']);
        $qty     = sanitize_text_field($_POST['pf_qty']);
        $type    = sanitize_text_field($_POST['pf_type']);
        $dims    = sanitize_text_field($_POST['pf_dims']);
        $message = sanitize_textarea_field($_POST['pf_message']);

        // Create WPCargo Shipment (Custom Post Type)
        if (post_type_exists('wpcargo_shipment')) {
            // Generate a unique tracking number
            $tracking_prefix = 'PFC';
            $tracking_number = $tracking_prefix . strtoupper(wp_generate_password(8, false));

            $shipment_id = wp_insert_post(array(
                'post_title'   => $tracking_number,
                'post_type'    => 'wpcargo_shipment',
                'post_status'  => 'publish',
            ));

            if ($shipment_id) {
                // Shipper Meta
                update_post_meta($shipment_id, 'wpcargo_shipper_name', $s_name);
                update_post_meta($shipment_id, 'wpcargo_shipper_phone', $s_phone);
                update_post_meta($shipment_id, 'wpcargo_shipper_address', $s_address);
                update_post_meta($shipment_id, 'wpcargo_shipper_email', $s_email);
                
                // Receiver Meta
                update_post_meta($shipment_id, 'wpcargo_receiver_name', $r_name);
                update_post_meta($shipment_id, 'wpcargo_receiver_phone', $r_phone);
                update_post_meta($shipment_id, 'wpcargo_receiver_address', $r_address);
                update_post_meta($shipment_id, 'wpcargo_receiver_email', $r_email);

                // Shipment Details Meta
                update_post_meta($shipment_id, 'wpcargo_weight', $weight);
                update_post_meta($shipment_id, 'wpcargo_qty', $qty);
                update_post_meta($shipment_id, 'wpcargo_type_of_shipment', $type);
                update_post_meta($shipment_id, 'wpcargo_dimensions', $dims);
                update_post_meta($shipment_id, 'wpcargo_comments', $message);
                
                // Set Tracking Number Meta (Crucial for WPCargo)
                update_post_meta($shipment_id, 'wpcargo_tracking_number', $tracking_number);
                update_post_meta($shipment_id, 'wpcargo_status', 'Pending');
            }
        }

        // Send Email Notification
        $to = 'info@primefreightcargos.com';
        $subject = 'New Shipment Created: ' . $tracking_number;
        $body = "Tracking Number: $tracking_number\n\n";
        $body .= "--- SHIPPER ---\nName: $s_name\nPhone: $s_phone\nAddress: $s_address\nEmail: $s_email\n\n";
        $body .= "--- RECEIVER ---\nName: $r_name\nPhone: $r_phone\nAddress: $r_address\nEmail: $r_email\n\n";
        $body .= "--- SHIPMENT ---\nType: $type\nWeight: $weight kg\nQty: $qty\nDimensions: $dims\n\nMessage:\n$message";
        
        $headers = array('Content-Type: text/plain; charset=UTF-8', 'From: Prime Freight Cargos <info@primefreightcargos.com>');

        wp_mail($to, $subject, $body, $headers);

        // Redirect to success page
        wp_redirect(add_query_arg(array('quote_sent' => '1', 'tracking' => $tracking_number), home_url('/shipping-quote')));
        exit;
    }
}
add_action('init', 'pf_handle_cargo_submission');

// 4. WooCommerce Integration: Freight Shipping Class
add_filter('woocommerce_package_rates', 'pf_freight_shipping_logic', 10, 2);
function pf_freight_shipping_logic($rates, $package) {
    $has_freight = false;
    foreach ($package['contents'] as $item) {
        $product = $item['data'];
        if ($product->get_shipping_class() === 'freight') {
            $has_freight = true;
            break;
        }
    }

    if ($has_freight) {
        // If freight class is present, you might want to hide other methods 
        // or add a custom message.
    }
    return $rates;
}
