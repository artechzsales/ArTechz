# Email Setup Instructions for ArTechz Contact Form

## Overview
The contact form on your website is configured to send emails to `artechzsales@gmail.com` using Web3Forms, a free service for handling form submissions.

## Setup Steps

### 1. Get Your Web3Forms Access Key

1. Visit [https://web3forms.com](https://web3forms.com)
2. Click "Get Started" or "Create Access Key"
3. Enter your email address: `artechzsales@gmail.com`
4. You'll receive an email with your unique access key
5. Copy the access key (it looks like: `a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6`)

### 2. Update the Contact Form Code

Open `/src/app/components/Home.tsx` and find this line (around line 33):

```javascript
access_key: "YOUR_WEB3FORMS_KEY",
```

Replace `YOUR_WEB3FORMS_KEY` with your actual access key from step 1.

### 3. hCaptcha Configuration

The form currently uses hCaptcha's test site key. For production:

1. Visit [https://www.hcaptcha.com/](https://www.hcaptcha.com/)
2. Sign up for a free account
3. Create a new site and get your site key
4. In `/src/app/components/Home.tsx`, replace the test key:

```javascript
sitekey="10000000-ffff-ffff-ffff-000000000001" // Test key
```

With your production key:

```javascript
sitekey="YOUR_HCAPTCHA_SITE_KEY"
```

## How It Works

1. **User fills out the form** with their name, email, and service interest
2. **User completes the hCaptcha** to prove they're not a bot
3. **Form submits to Web3Forms** which forwards the data to your email
4. **You receive an email** at artechzsales@gmail.com with:
   - Customer's name
   - Customer's email
   - Service they're interested in
   - Timestamp of submission

## Email Format

You'll receive emails with this format:

```
Subject: New Contact Form Submission from ArTechz Website

Service Interested: WordPress Development

Contact Information:
Name: John Doe
Email: john@example.com
```

## Testing

To test if everything works:

1. Fill out the form with your details
2. Complete the captcha
3. Click "Request Consultation"
4. Check your email at artechzsales@gmail.com
5. You should receive the test submission within 1-2 minutes

## Troubleshooting

### Not receiving emails?

1. **Check spam folder** - First submissions sometimes go to spam
2. **Verify access key** - Make sure you copied the entire key correctly
3. **Check email address** - Confirm the email in Web3Forms matches artechzsales@gmail.com
4. **Look at browser console** - Open Developer Tools (F12) and check for error messages

### Form not submitting?

1. **Complete captcha** - The form won't submit without completing hCaptcha
2. **Fill all required fields** - Name, email, and service are required
3. **Check internet connection** - The form needs internet to connect to Web3Forms

### Captcha not showing?

1. **Ad blockers** - Some ad blockers block captcha services
2. **Privacy extensions** - Browser privacy tools might block hCaptcha
3. **Try different browser** - Test in Chrome/Firefox/Safari

## Features

✅ Sends emails to artechzsales@gmail.com
✅ Includes customer contact information
✅ Protected by hCaptcha anti-spam
✅ Shows success message after submission
✅ Automatically resets form after 5 seconds
✅ Mobile-friendly and responsive
✅ Beautiful animations and transitions
✅ Loading state during submission

## Cost

- **Web3Forms**: Free for up to 250 submissions/month
- **hCaptcha**: Free forever
- **Total**: $0/month for basic usage

## Need More Submissions?

If you receive more than 250 form submissions per month:
- Web3Forms Pro: $5/month for unlimited submissions
- Or set up your own backend email service

## Support

- Web3Forms: [https://web3forms.com/docs](https://web3forms.com/docs)
- hCaptcha: [https://docs.hcaptcha.com/](https://docs.hcaptcha.com/)

---

**Important**: Remember to replace `YOUR_WEB3FORMS_KEY` with your actual access key before deploying to production!
