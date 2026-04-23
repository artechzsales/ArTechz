# ArTechz Website - Complete Setup Guide

## 🎉 Congratulations!

Your beautiful ArTechz website is ready! This guide will help you set up the contact forms to send emails to **artechzsales@gmail.com**.

---

## 📧 Email Setup (Required for Contact Forms)

### Step 1: Get Your Web3Forms Access Key

1. **Visit** [https://web3forms.com](https://web3forms.com)
2. **Click** "Get Started" (it's free!)
3. **Enter** your email: `artechzsales@gmail.com`
4. **Check** your email inbox for the access key
5. **Copy** the access key (looks like: `a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6`)

### Step 2: Update Both Contact Forms

#### Update Home Page Form:
1. Open `/src/app/components/Home.tsx`
2. Find line ~33: `access_key: "YOUR_WEB3FORMS_KEY",`
3. Replace `YOUR_WEB3FORMS_KEY` with your actual key

#### Update Contact Page Form:
1. Open `/src/app/components/Contact.tsx`
2. Find line ~36: `access_key: "YOUR_WEB3FORMS_KEY",`
3. Replace `YOUR_WEB3FORMS_KEY` with your actual key

**Example:**
```javascript
// Before
access_key: "YOUR_WEB3FORMS_KEY",

// After (with your real key)
access_key: "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
```

---

## 🛡️ Captcha Setup (Recommended for Production)

The forms currently use **hCaptcha's test key** which works for development. For production:

### Option 1: Keep Test Key (Easy but not secure)
- No action needed
- ⚠️ Not recommended for live websites

### Option 2: Get Production Key (Recommended)

1. **Visit** [https://www.hcaptcha.com/](https://www.hcaptcha.com/)
2. **Sign up** for free account
3. **Add your website** domain
4. **Copy** your site key

#### Update Home Page Captcha:
1. Open `/src/app/components/Home.tsx`
2. Find: `sitekey="10000000-ffff-ffff-ffff-000000000001"`
3. Replace with: `sitekey="YOUR_HCAPTCHA_SITE_KEY"`

#### Update Contact Page Captcha:
1. Open `/src/app/components/Contact.tsx`
2. Find: `sitekey="10000000-ffff-ffff-ffff-000000000001"`
3. Replace with: `sitekey="YOUR_HCAPTCHA_SITE_KEY"`

---

## 🧪 Testing Your Forms

### Test Checklist:

1. **Fill out the form** with your information
2. **Complete the captcha** (check the box)
3. **Click** "Request Consultation" or "Send Message"
4. **Look for** the success message
5. **Check** artechzsales@gmail.com (may take 1-2 minutes)
6. **Check spam folder** if you don't see it

### Expected Email Format:

**Home Page Form:**
```
Subject: New Contact Form Submission from ArTechz Website

Service Interested: WordPress Development

Contact Information:
Name: John Doe
Email: john@example.com
```

**Contact Page Form:**
```
Subject: New Contact Form Submission - Full Details

Contact Details:
Name: John Doe
Email: john@example.com
Phone: +1 (555) 123-4567

Service Interested: WordPress Development
Budget Range: $3,000 - $6,000

Message:
I need a new website for my business...
```

---

## 🎨 Your Website Features

### ✨ Beautiful Design Elements:
- 🌈 Gradient backgrounds with animated blobs
- 💫 Smooth hover animations on all interactive elements
- 🎭 Glass-morphism effects on forms
- ⭐ Floating particles and shapes
- 🎪 Staggered fade-in animations
- 🔄 Scale and translate effects on cards
- 🌊 Gradient text animations

### 📱 Fully Responsive:
- Mobile-first design
- Tablet optimized
- Desktop enhanced
- All breakpoints covered

### 🔒 Security Features:
- hCaptcha anti-spam protection
- Form validation
- Secure HTTPS submission
- No backend required

### 📊 Contact Forms:
1. **Home Page** - Quick contact form (Name, Email, Service)
2. **Contact Page** - Full contact form (All details + message)

---

## 📝 Important Notes

### Web3Forms Free Tier:
- ✅ **250 submissions/month** (free)
- ✅ Email forwarding to artechzsales@gmail.com
- ✅ File attachments support (if you add later)
- ✅ Spam filtering
- ✅ Auto-response emails (configurable)

### Need More Submissions?
- **Web3Forms Pro**: $5/month for unlimited
- **Alternative**: Set up your own backend

### Email Deliverability:
- First emails might go to spam
- Mark as "Not Spam" to train Gmail
- Consider adding web3forms.com to contacts

---

## 🚀 Deployment Checklist

Before going live:

- [ ] Replace Web3Forms test key with real key
- [ ] Replace hCaptcha test key with production key
- [ ] Test both contact forms
- [ ] Check emails arrive at artechzsales@gmail.com
- [ ] Verify on mobile devices
- [ ] Test in different browsers
- [ ] Check spam folder settings

---

## 🆘 Troubleshooting

### Form not submitting?
- ✓ Check captcha is completed
- ✓ Fill all required fields (marked with *)
- ✓ Check browser console for errors (F12)
- ✓ Verify internet connection

### Not receiving emails?
- ✓ Check spam/junk folder
- ✓ Verify access key is correct
- ✓ Confirm email is artechzsales@gmail.com in Web3Forms
- ✓ Wait 2-3 minutes (sometimes delayed)
- ✓ Try test submission from Web3Forms dashboard

### Captcha not showing?
- ✓ Disable ad blockers
- ✓ Check privacy extensions
- ✓ Try different browser
- ✓ Verify hCaptcha site key

### Success message not showing?
- ✓ Check browser console for errors
- ✓ Verify form submission logic
- ✓ Clear browser cache

---

## 📞 Support Resources

- **Web3Forms Docs**: [https://web3forms.com/docs](https://web3forms.com/docs)
- **hCaptcha Docs**: [https://docs.hcaptcha.com/](https://docs.hcaptcha.com/)
- **Test Email**: Submit form and check delivery

---

## 🎯 Next Steps

1. **Get your Web3Forms key** → Update both forms
2. **Test the forms** → Verify emails arrive
3. **(Optional) Get hCaptcha production key** → Better security
4. **Deploy your website** → Go live!

---

## 💡 Pro Tips

1. **Gmail Filters**: Set up a filter for "from:web3forms.com" to never go to spam
2. **Auto-Response**: Configure Web3Forms to send automatic "Thanks for contacting us" emails
3. **Notifications**: Set up mobile notifications for artechzsales@gmail.com
4. **Backup Email**: Add a secondary email in Web3Forms dashboard
5. **Analytics**: Track form submissions in Web3Forms dashboard

---

## ✅ Your Website is Ready!

Once you've added your Web3Forms access key, your website is 100% functional and ready to receive customer inquiries!

**Enjoy your beautiful new website! 🎉**
