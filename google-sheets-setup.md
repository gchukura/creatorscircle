# Google Sheets Contact Form Setup

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it "CreatorsCircle Contact Form Submissions"
4. In Row 1, add these column headers:
   - A1: **Timestamp**
   - B1: **Name**
   - C1: **Email**  
   - D1: **Type**
   - E1: **Subject**
   - F1: **Message**

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete any existing code in the editor
3. Paste this code:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSheet();
    
    // Get form data
    var timestamp = e.parameter.timestamp || new Date().toISOString();
    var name = e.parameter.name;
    var email = e.parameter.email;
    var type = e.parameter.type;
    var subject = e.parameter.subject;
    var message = e.parameter.message;
    
    // Add new row with form data
    sheet.appendRow([
      new Date(timestamp),
      name,
      email,
      type,
      subject,
      message
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (💾 icon)
5. Name your project "Contact Form Handler"

## Step 3: Deploy the Script

1. Click **Deploy** → **New Deployment**
2. Click the gear icon ⚙️ next to "Type"
3. Select **Web app**
4. Set these options:
   - **Description**: "Contact form handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone"
5. Click **Deploy**
6. **Important**: Copy the Web app URL that appears - you'll need this!

## Step 4: Add the URL to Your Replit Project

1. In your Replit project, go to the **Secrets** tab (🔐)
2. Add a new secret:
   - **Key**: `GOOGLE_SCRIPT_URL`
   - **Value**: Paste the Web app URL you copied from step 3

## Step 5: Test Your Contact Form

1. Your website contact form will now save submissions to your Google Sheet
2. Each submission will create a new row with all the form data
3. You can check your Google Sheet anytime to see new messages

## Optional: Email Notifications

To get email alerts when someone submits the form, add this to your Google Apps Script:

```javascript
// Add this inside the doPost function, after sheet.appendRow([...]);

// Send email notification (optional)
var emailSubject = "New Contact Form Submission - " + subject;
var emailBody = `
New contact form submission:

Name: ${name}
Email: ${email}
Type: ${type}
Subject: ${subject}

Message:
${message}

Submitted: ${new Date(timestamp).toLocaleString()}
`;

// Replace with your email address
MailApp.sendEmail("your-email@gmail.com", emailSubject, emailBody);
```

## Troubleshooting

- **Form not working**: Check that the GOOGLE_SCRIPT_URL secret is correctly set in Replit
- **No data in sheet**: Verify the Google Apps Script is deployed as a "Web app" with "Anyone" access
- **Permission errors**: Make sure you're logged into the same Google account that owns the sheet

Your contact form is now fully functional and free! All submissions will be saved to your Google Sheet automatically.