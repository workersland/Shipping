<?php
/**
 * Template Name: Shipping Quote & Tracking
 * Description: A custom page template for PrimeFreight Logistics.
 */

get_header(); ?>

<div id="primary" className="content-area pf-quote-page">
    <main id="main" className="site-main">
        
        <header className="pf-page-header">
            <div className="container">
                <h1>Request a Shipping Quote</h1>
                <p>Fast, Safe, Global Logistics Solutions</p>
            </div>
        </header>

        <section className="pf-section">
            <div className="container">
                <div className="pf-grid">
                    
                    <!-- Quote Form -->
                    <div className="pf-col-form">
                        <div className="pf-card">
                            <h2>Shipment Details</h2>
                            <?php 
                            if (isset($_GET['quote_sent'])) {
                                $tracking = isset($_GET['tracking']) ? sanitize_text_field($_GET['tracking']) : '';
                                echo '<div className="pf-success">';
                                echo '<strong>Success!</strong> Your shipment has been created.<br>';
                                if ($tracking) {
                                    echo 'Your Tracking Number is: <strong style="font-size: 20px; color: #2563eb;">' . $tracking . '</strong><br>';
                                    echo 'Please save this number to track your cargo.';
                                }
                                echo '</div>';
                            }
                            echo do_shortcode('[cargo_quote]'); 
                            ?>
                        </div>
                    </div>

                    <!-- Tracking Sidebar -->
                    <div className="pf-col-sidebar">
                        <div className="pf-card pf-dark">
                            <h3>Track Your Shipment</h3>
                            <p>Enter your tracking ID to see real-time status.</p>
                            <?php 
                            if (shortcode_exists('wpcargo_shipment_track_form')) {
                                echo do_shortcode('[wpcargo_shipment_track_form]');
                            } else {
                                echo '<p className="pf-error">WPCargo plugin is not active.</p>';
                            }
                            ?>
                        </div>
                        
                        <div className="pf-contact-box">
                            <h4>Need Help?</h4>
                            <p>Email: info@primefreightcargos.com</p>
                            <a href="https://wa.me/442071234567" className="pf-whatsapp-btn">Chat on WhatsApp</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>

    </main>
</div>

<?php get_footer(); ?>
