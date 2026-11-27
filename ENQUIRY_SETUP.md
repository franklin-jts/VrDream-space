# Email Enquiry Setup

The homepage enquiry forms use EmailJS and send submissions to
`info@vrdreamspace.com`. Form delivery requires an EmailJS service and template;
the browser must not report success until EmailJS accepts the submission.

## Configure EmailJS

1. In EmailJS, connect the mailbox that should send enquiry notifications.
2. Create an email template and set **To Email** to `info@vrdreamspace.com`.
3. Use these template variables in the subject/body:
   - `{{name}}`
   - `{{phone}}`
   - `{{service}}`
   - `{{area}}` (optional; only the hero form includes the area field)
4. Copy `.env.example` to `.env.local` and add the Service ID, Template ID,
   and Public Key from EmailJS.
5. Restart the Vite server after changing `.env.local`.

The EmailJS public key is intended for browser use. Do not put an EmailJS
private key, SMTP password, or other server secret in any `VITE_` variable.
Restrict the EmailJS key to your production website origins and configure
EmailJS rate limits to reduce spam.

## Forms

The homepage hero and callback forms share `src/components/home/useLeadForm.js`.
Each submission sends the form fields through EmailJS. A success message appears
only after EmailJS accepts the request; missing configuration or delivery errors
are reported to the visitor, who can email `info@vrdreamspace.com` directly.

EmailJS processes submitted names and phone numbers to deliver these enquiries.
