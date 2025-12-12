# 🧠 Google Forms Mental Health Stress Assessment - Auto Scorer

Automatically calculate stress scores from Google Forms responses and instantly email results to respondents. Perfect for mental health assessments, wellness checks, and research surveys.

## ✨ Features

- ✅ **Instant Results** - Respondents receive their scores via email immediately after submission
- ✅ **Fully Automated** - No manual calculation needed
- ✅ **100% Free** - Uses Google's free tier (Apps Script, Gmail)
- ✅ **Customizable** - Easy configuration for different question counts and scoring ranges
- ✅ **Privacy Focused** - All data stays in your Google account
- ✅ **Professional Emails** - Clean, formatted result emails with stress level interpretation

## 📊 Default Scoring

For 10 questions with 1-5 scale (min: 10, max: 50):

- **10-20**: Low Stress ✅
- **21-35**: Moderate Stress ⚠️
- **36-50**: High Stress 🔴

## 🚀 Quick Start

### Prerequisites

- Google Account
- Google Form with linear scale questions (1-5)
- Email collection enabled in your form

### Installation (5 minutes)

#### Step 1: Create Your Google Form

1. Create a new Google Form
2. Enable **"Collect email addresses"** in Settings
3. Add your stress assessment questions as **Linear scale** (1-5)
   - 1 = No stress/Not at all
   - 5 = High stress/Very much

#### Step 2: Link to Google Sheets

1. In your form, click the **"Responses"** tab
2. Click the Google Sheets icon to create a linked spreadsheet
3. Open the spreadsheet

#### Step 3: Find Your Column Numbers

1. Look at your spreadsheet header row
2. Identify which columns contain:
   - **Email address** (usually Column B = 2)
   - **First stress question** (count columns - usually H = 8)
   - Where you want **results** (suggest R = 18 for score, S = 19 for level)

**Quick Reference:**
```
A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, J=10,
K=11, L=12, M=13, N=14, O=15, P=16, Q=17, R=18, S=19...
```

#### Step 4: Install the Script

1. In your spreadsheet, go to **Extensions → Apps Script**
2. Delete any existing code
3. Copy the entire script from `stress-assessment-script.js`
4. **IMPORTANT: Configure these variables at the top:**

```javascript
var EMAIL_COLUMN = 2;              // Column B (email)
var FIRST_QUESTION_COLUMN = 8;     // Column H (first stress question)
var NUMBER_OF_QUESTIONS = 10;      // How many stress questions
var SCORE_COLUMN = 18;             // Column R (where to write score)
var STRESS_LEVEL_COLUMN = 19;      // Column S (where to write stress level)
```

5. Click **Save** (disk icon)

#### Step 5: Set Up the Trigger

1. In Apps Script, click the **Triggers** icon (clock icon on left)
2. Click **"+ Add Trigger"**
3. Configure:
   - **Function**: `onFormSubmit`
   - **Event source**: `From spreadsheet`
   - **Event type**: `On form submit`
4. Click **Save**
5. **Authorize** the script when prompted (click Review Permissions → Advanced → Go to project → Allow)

#### Step 6: Test!

1. Submit a test response to your form
2. Check your email - you should receive results within seconds
3. Check the spreadsheet - score and stress level should appear in the result columns

## 🔧 Configuration

### Basic Configuration

Open the script and modify these variables at the top:

```javascript
// Which column has the email? (B=2, C=3, etc.)
var EMAIL_COLUMN = 2;

// Which column is your FIRST stress question? (H=8, I=9, etc.)
var FIRST_QUESTION_COLUMN = 8;

// How many stress questions? (each should be 1-5 scale)
var NUMBER_OF_QUESTIONS = 10;

// Where to write results?
var SCORE_COLUMN = 18;           // Column R
var STRESS_LEVEL_COLUMN = 19;    // Column S
```

### Advanced: Custom Scoring Ranges

Modify these if you have different question counts or want different ranges:

```javascript
// For 10 questions (range: 10-50)
var LOW_STRESS_MIN = 10;
var LOW_STRESS_MAX = 20;
var MODERATE_STRESS_MIN = 21;
var MODERATE_STRESS_MAX = 35;
var HIGH_STRESS_MIN = 36;
var HIGH_STRESS_MAX = 50;
```

Example for 5 questions (range: 5-25):
```javascript
var NUMBER_OF_QUESTIONS = 5;
var LOW_STRESS_MIN = 5;
var LOW_STRESS_MAX = 10;
var MODERATE_STRESS_MIN = 11;
var MODERATE_STRESS_MAX = 18;
var HIGH_STRESS_MIN = 19;
var HIGH_STRESS_MAX = 25;
```

### Customize Email Messages

Find this section in the script to customize messages:

```javascript
if (score >= LOW_STRESS_MIN && score <= LOW_STRESS_MAX) {
  stressLevel = "Low Stress";
  emoji = "✅";
  message = "Your custom message here!";
}
```

## 🛠️ Helper Tools

### Find Your Column Numbers Automatically

Run the `findColumnNumbers()` function:

1. In Apps Script, select `findColumnNumbers` from the function dropdown
2. Click **Run** (▶️ icon)
3. Click **Execution log** to see your column layout
4. Update the configuration variables accordingly

## 📧 Email Format

Respondents receive a professional email like this:

```
Subject: Your Stress Assessment Results

Hello,

Thank you for completing the stress assessment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
YOUR RESULTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total Score: 32/50
Stress Level: ⚠️ Moderate Stress

You're experiencing moderate stress. Consider incorporating 
stress-reduction techniques into your routine.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
WHAT YOUR SCORE MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• 10-20: Low Stress ✅
• 21-35: Moderate Stress ⚠️
• 36-50: High Stress 🔴

Remember: This is a screening tool, not a diagnosis...
```

## 🐛 Troubleshooting

### Script Not Running

**Problem**: Nothing happens after form submission

**Solution**:
- Check that the trigger is set up correctly (Step 5)
- Verify trigger event type is **"On form submit"** not "On edit"
- Check execution logs: Apps Script → Executions

### Wrong Score Calculation

**Problem**: Score shows phone number or age

**Solution**:
- Double-check `FIRST_QUESTION_COLUMN` is set to the correct column
- Verify `NUMBER_OF_QUESTIONS` matches your actual question count
- Run `findColumnNumbers()` to verify your layout

### Email Not Sending

**Problem**: No email received

**Solution**:
- Verify "Collect email addresses" is enabled in Form Settings
- Check `EMAIL_COLUMN` is correct
- Check spam/junk folder
- Look at execution logs for errors

### Multiple Score Columns Created

**Problem**: New columns keep appearing

**Solution**:
- Make sure you set **fixed** `SCORE_COLUMN` and `STRESS_LEVEL_COLUMN`
- Delete extra columns in the spreadsheet
- The script should now use the same columns every time

### Authorization Issues

**Problem**: Script asks for permissions repeatedly

**Solution**:
- Complete the authorization flow fully
- Use the same Google account for Form and Script
- Check if your organization allows Apps Script

## 📋 Example Spreadsheet Layout

```
| A          | B              | C    | D   | E   | F    | G     | H  | I  | J  | ... | R     | S              |
|------------|----------------|------|-----|-----|------|-------|----|----|----|----|-------|----------------|
| Timestamp  | Email Address  | Name | Age | DOB | City | Phone | Q1 | Q2 | Q3 | Q10| Score | Stress Level   |
| 12/12/2025 | user@email.com | John | 35  | ... | ...  | ...   | 3  | 4  | 2  | 5  | 32    | Moderate Stress|
```

## 🔒 Privacy & Security

- ✅ All data stays in your Google account
- ✅ No third-party services involved
- ✅ Emails sent from your Gmail account
- ✅ Script runs in your Apps Script environment
- ✅ You control all data and access

## 📝 License

MIT License - Feel free to use, modify, and distribute

## 🤝 Contributing

Issues and pull requests welcome! Areas for contribution:
- Additional language support
- SMS notifications
- Advanced analytics
- Custom email templates
- Multi-language support

## ⚠️ Disclaimer

This tool is for screening and informational purposes only. It is **not** a diagnostic tool and should **not** replace professional mental health assessment or treatment. If you or someone you know is experiencing mental health difficulties, please consult a qualified mental health professional.

## 📞 Support

- Report issues on GitHub
- Check the troubleshooting section
- Review execution logs in Apps Script

---

**Made with ❤️ for mental health awareness**

*Star this repo if it helped you!* ⭐
