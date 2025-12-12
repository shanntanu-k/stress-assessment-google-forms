/**
 * =============================================================================
 * GOOGLE FORMS MENTAL HEALTH STRESS ASSESSMENT - AUTO SCORER & EMAIL SENDER
 * =============================================================================
 * 
 * This script automatically calculates stress scores from Google Form responses
 * and emails results to respondents immediately after submission.
 * 
 * SETUP INSTRUCTIONS:
 * -------------------
 * 1. Configure the column numbers below to match YOUR form structure
 * 2. Set up the trigger: Apps Script → Triggers → Add Trigger
 *    - Function: onFormSubmit
 *    - Event source: From spreadsheet
 *    - Event type: On form submit
 * 3. Authorize the script when prompted
 * 4. Test by submitting your form!
 * 
 * CONFIGURATION:
 * --------------
 * Modify these values to match your spreadsheet column layout:
 */

// ==== EMAIL COLUMN ====
// Which column contains the respondent's email address?
// Example: If email is in column B, set this to 2
var EMAIL_COLUMN = 2;

// ==== STRESS QUESTION COLUMNS ====
// Which column does your FIRST stress question start in?
// Example: If questions start in column H, set this to 8
var FIRST_QUESTION_COLUMN = 8;

// How many stress questions do you have? (1-5 scale)
var NUMBER_OF_QUESTIONS = 10;

// ==== RESULT COLUMNS ====
// Where should the score be written?
// Example: Column R = 18
var SCORE_COLUMN = 18;

// Where should the stress level be written?
// Example: Column S = 19
var STRESS_LEVEL_COLUMN = 19;

// ==== SCORING RANGES ====
// Customize your stress level ranges (must match your question count)
// For 10 questions (1-5 scale): min=10, max=50
var LOW_STRESS_MIN = 10;
var LOW_STRESS_MAX = 20;
var MODERATE_STRESS_MIN = 21;
var MODERATE_STRESS_MAX = 35;
var HIGH_STRESS_MIN = 36;
var HIGH_STRESS_MAX = 50;

/**
 * =============================================================================
 * MAIN FUNCTION - DO NOT EDIT BELOW UNLESS YOU KNOW WHAT YOU'RE DOING
 * =============================================================================
 */

function onFormSubmit(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var lastRow = sheet.getLastRow();
    
    // Get stress question responses from configured columns
    var stressResponses = sheet.getRange(
      lastRow, 
      FIRST_QUESTION_COLUMN, 
      1, 
      NUMBER_OF_QUESTIONS
    ).getValues()[0];
    
    // Get email from configured column
    var email = sheet.getRange(lastRow, EMAIL_COLUMN).getValue();
    
    // Calculate score
    var score = 0;
    var questionCount = 0;
    
    for (var i = 0; i < stressResponses.length; i++) {
      var value = stressResponses[i];
      if (value && !isNaN(value)) {
        var numValue = parseInt(value);
        // Only accept values 1-5 (valid stress ratings)
        if (numValue >= 1 && numValue <= 5) {
          score += numValue;
          questionCount++;
        }
      }
    }
    
    Logger.log("Stress responses: " + stressResponses);
    Logger.log("Score: " + score + " from " + questionCount + " questions");
    Logger.log("Email: " + email);
    
    // Validate we got all expected questions
    if (questionCount !== NUMBER_OF_QUESTIONS) {
      Logger.log("WARNING: Expected " + NUMBER_OF_QUESTIONS + " questions, found " + questionCount);
    }
    
    // Determine stress level based on configured ranges
    var stressLevel = "";
    var emoji = "";
    var message = "";
    
    if (score >= LOW_STRESS_MIN && score <= LOW_STRESS_MAX) {
      stressLevel = "Low Stress";
      emoji = "✅";
      message = "Your stress levels appear to be manageable. Keep up your healthy habits!";
    } else if (score >= MODERATE_STRESS_MIN && score <= MODERATE_STRESS_MAX) {
      stressLevel = "Moderate Stress";
      emoji = "⚠️";
      message = "You're experiencing moderate stress. Consider incorporating stress-reduction techniques into your routine.";
    } else if (score >= HIGH_STRESS_MIN && score <= HIGH_STRESS_MAX) {
      stressLevel = "High Stress";
      emoji = "🔴";
      message = "Your stress levels are high. It may be helpful to speak with a mental health professional or trusted person.";
    } else {
      stressLevel = "Invalid Score";
      emoji = "❌";
      message = "There was an issue calculating your score. Please contact support.";
    }
    
    // Write results to configured columns
    sheet.getRange(lastRow, SCORE_COLUMN).setValue(score);
    sheet.getRange(lastRow, STRESS_LEVEL_COLUMN).setValue(stressLevel);
    
    // Send email if valid email address exists
    if (email && email.toString().includes('@')) {
      var subject = "Your Stress Assessment Results";
      var maxScore = NUMBER_OF_QUESTIONS * 5;
      
      var body = "Hello,\n\n" +
                 "Thank you for completing the stress assessment.\n\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
                 "YOUR RESULTS\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
                 "Total Score: " + score + "/" + maxScore + "\n" +
                 "Stress Level: " + emoji + " " + stressLevel + "\n\n" +
                 message + "\n\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
                 "WHAT YOUR SCORE MEANS\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
                 "• " + LOW_STRESS_MIN + "-" + LOW_STRESS_MAX + ": Low Stress ✅\n" +
                 "• " + MODERATE_STRESS_MIN + "-" + MODERATE_STRESS_MAX + ": Moderate Stress ⚠️\n" +
                 "• " + HIGH_STRESS_MIN + "-" + HIGH_STRESS_MAX + ": High Stress 🔴\n\n" +
                 "Remember: This is a screening tool, not a diagnosis. If you're struggling, please reach out to a mental health professional or trusted person for support.\n\n" +
                 "Take care of yourself!\n\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
      
      MailApp.sendEmail({
        to: email.toString(),
        subject: subject,
        body: body
      });
      
      Logger.log("Email sent successfully to: " + email);
    } else {
      Logger.log("No valid email found. Email value: " + email);
    }
    
  } catch (error) {
    Logger.log("ERROR: " + error.toString());
    Logger.log("Error stack: " + error.stack);
  }
}

/**
 * =============================================================================
 * HELPER FUNCTION - Find Column Numbers (Optional)
 * =============================================================================
 * Run this function once to see your column layout and find the correct numbers
 * Apps Script → Select function → Run
 */

function findColumnNumbers() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  
  Logger.log("=== YOUR COLUMN LAYOUT ===");
  for (var i = 0; i < headers.length; i++) {
    Logger.log("Column " + (i + 1) + " (Column " + columnToLetter(i + 1) + "): " + headers[i]);
  }
  Logger.log("\n=== CONFIGURATION GUIDE ===");
  Logger.log("Find your email column number and your first stress question column number above.");
  Logger.log("Update the configuration variables at the top of the script accordingly.");
}

// Convert column number to letter (e.g., 1 = A, 18 = R)
function columnToLetter(column) {
  var temp, letter = '';
  while (column > 0) {
    temp = (column - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    column = (column - temp - 1) / 26;
  }
  return letter;
}