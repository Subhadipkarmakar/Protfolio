// EmailJS Configuration
// To enable EmailJS functionality, follow these steps:
// 1. Sign up at https://www.emailjs.com/
// 2. Create a service and template
// 3. Get your public key, service ID, and template ID
// 4. Uncomment and fill in the configuration below
// 5. Include this file in your HTML before main.js

window.emailjsConfigured = true;

window.emailjsConfig = {
  publicKey: 'FVIHxc4WSrdHh62P_',         // Your Public Key
  serviceId: 'service_qugbeek',           // Your Service ID
  templateId: 'template_pln8r8k'          // Your Template ID
};

// Current status: Using mailto fallback
// The contact form will open the user's email client with pre-filled information
emailjs.init(window.emailjsConfig.publicKey);

console.log('📧 Contact Form Status: Using mailto fallback');
console.log('💡 To enable direct email sending, configure EmailJS in js/emailjs-config.js');