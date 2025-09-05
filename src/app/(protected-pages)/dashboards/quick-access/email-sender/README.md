# Email Sender

A comprehensive email sender interface for sending automated emails to vessels with various templates.

## Features

### 📧 Email Templates
- **Activation**: Send activation emails to vessels
- **Password Change**: Send password change notifications with SSID and Wi-Fi credentials
- **IP Request**: Send IP configuration request notifications
- **OTP In**: Send one-time password emails

### 📋 Form Fields
- **Email Template**: Required dropdown with 4 template options
- **Recipient Email**: Required email field with validation
- **Vessel Name**: Required text field
- **KIT Number**: Required text field
- **Sub Customer**: Required text field
- **SSID**: Required for password change emails only
- **Wi-Fi Password**: Required for password change emails only
- **Signatory**: Required dropdown (Admin option available)

### 🎯 Key Functionalities

#### 1. Dynamic Form Validation
- Real-time form validation with error messages
- Conditional field requirements based on email template
- Email format validation

#### 2. Email Preview
- Live preview of email content based on selected template
- Shows formatted email with recipient details
- Dynamic content updates as form data changes

#### 3. Email Statistics Dashboard
- Total emails sent this month
- Successfully delivered count with success rate
- Failed delivery tracking
- Pending emails in queue

#### 4. Recent Emails History
- Table view of recently sent emails
- Status tracking (Sent/Failed/Pending)
- Time stamps with relative time display
- Refresh functionality

#### 5. Responsive Design
- Two-column layout on larger screens
- Mobile-friendly responsive design
- Clean card-based interface

## Components Structure

```
email-sender/
├── page.tsx                    # Main page with tabs navigation
├── types.ts                    # TypeScript type definitions
├── utils.ts                    # Utility functions and validation
└── _components/
    ├── index.ts               # Component exports
    ├── EmailSender.tsx        # Main email form component
    ├── EmailPreview.tsx       # Email preview component
    ├── RecentEmails.tsx       # Recent emails table
    ├── EmailStats.tsx         # Statistics cards
    └── EmailSenderService.ts  # Mock service for email sending
```

## Usage

### Basic Email Sending
1. Select an email template from the dropdown
2. Fill in the required recipient and vessel information
3. Add conditional fields (SSID/Wi-Fi password for password change)
4. Select a signatory
5. Click "Send Email"

### Email Preview
- Switch to the "Preview" tab to see how the email will look
- Preview updates in real-time as you modify form fields
- Shows proper email formatting and content

### Viewing Recent Emails
- Switch to "Recent Emails" tab to see email history
- View status, timestamps, and recipient information
- Use the refresh button to update the list

## Email Templates

### Activation Email
```
Subject: Vessel Activation - [Vessel Name]
Content: Vessel activation confirmation with details
```

### Password Change Email
```
Subject: Password Change Notification - [Vessel Name]
Content: New Wi-Fi credentials and connection details
Required: SSID, Wi-Fi Password
```

### IP Request Email
```
Subject: IP Configuration Request - [Vessel Name]
Content: IP configuration request notification
```

### OTP Email
```
Subject: One-Time Password - [Vessel Name]
Content: Generated OTP with expiration notice
```

## Technical Details

### Form Validation
- Uses custom validation functions in `utils.ts`
- Real-time error display and clearing
- Conditional validation based on email template

### State Management
- Local React state for form data
- Form change callbacks for preview updates
- Loading states for better UX

### Styling
- Tailwind CSS for styling
- UI components from the shared component library
- Dark mode support

### Error Handling
- Toast notifications for success/error messages
- Form validation error display
- Service layer error handling

## Future Enhancements

1. **Template Customization**: Allow users to customize email templates
2. **Bulk Email Sending**: Support for sending emails to multiple recipients
3. **Email Scheduling**: Schedule emails for future delivery
4. **Advanced Analytics**: More detailed email delivery analytics
5. **Email Attachments**: Support for file attachments
6. **Template Variables**: Dynamic template variable insertion
