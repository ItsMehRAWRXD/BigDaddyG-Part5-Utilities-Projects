# AWS Cost Analyzer Pro - Setup Guide

## Quick Start (5 Minutes)

### Step 1: Download and Extract
1. Download your AWS Cost Analyzer Pro package
2. Extract all files to a folder on your computer
3. Note the location - you'll need it for the next steps

### Step 2: Deploy to Web Server
Choose one of these options:

#### Option A: Local Testing
1. Double-click `index.html` to open in your browser
2. That's it! The tool works offline with sample data

#### Option B: Shared Hosting (Recommended)
1. Upload all files to your web hosting account
2. Access via your domain (e.g., `yourdomain.com/aws-analyzer/`)
3. Share the link with your team

#### Option C: Cloud Hosting
1. Upload to AWS S3, Google Cloud Storage, or similar
2. Enable static website hosting
3. Get your public URL

### Step 3: Configure AWS (Optional)
1. Open the tool in your browser
2. Go to the **Settings** tab
3. Enter your AWS credentials:
   - Access Key ID
   - Secret Access Key
   - Region
4. Click **Save Configuration**

**Note**: For demo purposes, the tool works with sample data without AWS credentials.

### Step 4: Set Your Budget
1. In the Settings tab, set your monthly budget
2. Configure alert threshold (e.g., 80%)
3. Add your email for notifications
4. Save settings

## Detailed Configuration

### AWS Permissions Setup
To connect to real AWS data, your AWS user needs these permissions:
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "ce:GetCostAndUsage",
                "ce:GetUsageReport",
                "ce:GetDimensionValues",
                "ce:GetReservationCoverage",
                "ce:GetReservationPurchaseRecommendation",
                "ce:GetReservationUtilization"
            ],
            "Resource": "*"
        }
    ]
}
```

### Customization Options

#### Changing Colors/Branding
1. Open `styles.css`
2. Find the color variables at the top
3. Change the `#667eea` color to your brand color
4. Save and refresh

#### Adding Your Logo
1. Replace the header text with your logo image
2. Update the `header h1` section in `index.html`
3. Add your logo as an `<img>` tag

#### Custom Domain Setup
1. Point your domain to your hosting provider
2. Update any hardcoded URLs in the JavaScript
3. Test all functionality

## Troubleshooting

### Charts Not Showing
- Check browser console for errors
- Ensure internet connection (for Chart.js library)
- Try refreshing the page

### AWS Data Not Loading
- Verify AWS credentials are correct
- Check AWS region selection
- Ensure proper IAM permissions

### Reports Not Downloading
- Check browser download permissions
- Try a different browser
- Clear browser cache

## Advanced Features

### Multi-Account Support
To add multiple AWS accounts:
1. Modify the settings form to accept multiple credentials
2. Update the JavaScript to handle account switching
3. Add account selection dropdown

### Custom Reports
To create custom report templates:
1. Add new report types in the reports section
2. Modify the `generateReport()` function
3. Create custom data processing logic

### API Integration
For server-side integration:
1. Set up a backend API
2. Modify the JavaScript to call your API
3. Handle authentication securely

## Security Best Practices

### Production Deployment
- Use HTTPS for all communications
- Implement proper AWS IAM roles
- Store credentials in environment variables
- Enable AWS CloudTrail logging

### Data Protection
- All data processing happens client-side
- No cost data is sent to external servers
- Credentials stored locally only

## Support and Updates

### Getting Help
- Check the troubleshooting section first
- Email support: [your-email@domain.com]
- Community forum: [your-forum-link]

### Updates
- Check for updates every 6 months
- New features added regularly
- Security updates as needed

### Custom Development
Need additional features? Contact us for custom development services.

---

**Congratulations! You now have a professional AWS cost management tool.**
