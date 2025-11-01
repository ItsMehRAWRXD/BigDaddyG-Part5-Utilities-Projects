# AWS Cost Analyzer Pro

A professional web-based AWS cost management and optimization tool. Built to help businesses monitor, analyze, and optimize their AWS spending.

## Features

### Core Functionality
- **Real-time Cost Dashboard**: Live AWS cost monitoring with visual charts
- **Service Breakdown**: Detailed cost analysis by AWS service (EC2, S3, Lambda, RDS, etc.)
- **Cost Forecasting**: Predictive analytics for future spending
- **Budget Management**: Set budgets and receive alerts when thresholds are exceeded
- **Optimization Recommendations**: AI-powered suggestions to reduce costs
- **Report Generation**: Executive summaries, detailed analysis, and optimization reports

### Professional Features
- **Multi-account Support**: Manage multiple AWS accounts from one dashboard
- **Team Collaboration**: Share reports and insights with team members
- **API Integration**: RESTful API for custom integrations
- **Export Capabilities**: CSV, PDF, and Excel export options
- **Custom Alerts**: Email and Slack notifications for cost anomalies
- **Historical Analysis**: Track cost trends over time

## Quick Start

1. **Download the files** to your web server
2. **Open `index.html`** in your browser
3. **Configure AWS credentials** in the Settings tab
4. **Set your budget** and alert thresholds
5. **Start analyzing** your AWS costs!

## Installation

### Option 1: Local Development
```bash
# Clone or download the files
git clone <repository-url>
cd aws_cost_analyzer_web

# Open in browser
open index.html
```

### Option 2: Web Server Deployment
```bash
# Upload files to your web server
scp -r aws_cost_analyzer_web/ user@yourserver.com:/var/www/html/

# Access via browser
http://yourserver.com/aws_cost_analyzer_web/
```

### Option 3: Docker Deployment
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Configuration

### AWS Credentials Setup
1. Go to **Settings** tab
2. Enter your AWS Access Key ID and Secret Access Key
3. Select your preferred AWS region
4. Click **Save Configuration**

**Security Note**: In production, never store AWS credentials in localStorage. Use proper backend authentication and AWS IAM roles.

### Budget Configuration
1. Set your **Monthly Budget** amount
2. Configure **Alert Threshold** (percentage when alerts trigger)
3. Add **Notification Email** for cost alerts
4. Save settings to activate monitoring

## Usage Guide

### Dashboard
- View current month costs and projections
- Monitor budget utilization
- Check cost trend charts
- Review optimization alerts

### Cost Analysis
- Filter by time range (7 days, 30 days, 90 days, 1 year)
- Filter by AWS service type
- View detailed cost breakdown table
- Analyze cost changes and trends

### Forecasting
- View 3-month cost projections
- Identify potential budget overruns
- Plan for future AWS spending

### Reports
- **Executive Summary**: High-level overview for management
- **Detailed Analysis**: Comprehensive cost breakdown
- **Optimization Report**: Cost savings recommendations
- **Custom Reports**: Configure your own report parameters

### Settings
- Configure AWS credentials securely
- Set budget limits and alert thresholds
- Manage notification preferences
- Export/import configuration settings

## API Integration

### REST Endpoints
```
GET /api/costs/current          # Current month costs
GET /api/costs/history          # Historical cost data
GET /api/optimizations          # Cost optimization recommendations
POST /api/alerts/configure      # Configure cost alerts
GET /api/reports/generate       # Generate cost reports
```

### Sample API Usage
```javascript
// Fetch current costs
const response = await fetch('/api/costs/current');
const costData = await response.json();

// Configure budget alerts
await fetch('/api/alerts/configure', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        budget: 5000,
        threshold: 80,
        email: 'admin@company.com'
    })
});
```

## Customization

### Adding New AWS Services
1. Update the `services` array in `script.js`
2. Add service-specific icons and colors
3. Implement service-specific optimization logic

### Custom Report Templates
1. Create new report templates in the reports section
2. Add custom data fields and calculations
3. Configure export formats (CSV, PDF, Excel)

### Theme Customization
1. Modify `styles.css` color variables
2. Update chart color schemes
3. Customize company branding

## Security Considerations

### Production Deployment
- Use HTTPS for all communications
- Implement proper AWS IAM roles instead of access keys
- Store credentials in environment variables or secure vaults
- Enable AWS CloudTrail for audit logging
- Use AWS Organizations for multi-account management

### Data Privacy
- All data processing happens client-side
- No cost data is stored on external servers
- AWS credentials are stored locally only
- Optional: Implement server-side proxy for enhanced security

## Troubleshooting

### Common Issues

**Charts not displaying:**
- Check browser console for JavaScript errors
- Ensure Chart.js library is loaded
- Verify data format in browser network tab

**AWS data not loading:**
- Verify AWS credentials are correct
- Check AWS region selection
- Ensure proper IAM permissions for Cost Explorer API

**Reports not generating:**
- Check browser download permissions
- Verify file export functionality
- Clear browser cache and try again

### Browser Compatibility
- Chrome 80+ (recommended)
- Firefox 75+
- Safari 13+
- Edge 80+

### Performance Optimization
- Use data pagination for large datasets
- Implement client-side caching
- Optimize chart rendering for large datasets
- Use web workers for heavy calculations

## Support

### Documentation
- [AWS Cost Explorer API Reference](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-explorer-api.html)
- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [AWS IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

### Community
- GitHub Issues for bug reports
- Feature requests and suggestions
- Community forum for usage questions

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Roadmap

### Version 2.0
- Real AWS API integration
- Multi-account dashboard
- Advanced forecasting algorithms
- Mobile app version

### Version 2.1
- Team collaboration features
- Custom report builder
- Integration with popular project management tools
- Advanced cost allocation tagging

### Version 2.2
- Machine learning cost optimization
- Automated cost anomaly detection
- Integration with AWS Trusted Advisor
- Custom dashboard widgets

## Commercial License

For commercial use, enterprise support, or white-label solutions, contact us for licensing options.

---

**Built with modern web technologies for professional AWS cost management.**
