
/**
 * Google Apps Script for HSK1ReviewWithJoy
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Go to Extensions > Apps Script.
 * 3. Paste this code into Code.gs.
 * 4. Click "Deploy" > "New deployment".
 * 5. Select type "Web app".
 * 6. Configuration:
 *    - Description: "v1"
 *    - Execute as: "Me" (your email)
 *    - Who has access: "Anyone" (IMPORTANT!)
 * 7. Click "Deploy" and copy the "Web app URL" (ends with /exec).
 * 8. Paste the URL into `services/api.ts` in your React app.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Wait for up to 10 seconds for other requests to finish.
  lock.tryLock(10000);

  try {
    // 1. Parse the incoming data
    // The React app sends data as 'text/plain' to avoid CORS preflight,
    // so we parse the raw string body.
    var jsonString = e.postData.contents;
    var data = JSON.parse(jsonString);
    
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var timestamp = new Date();

    // 2. Handle Syntax Exam Data
    if (data.type === 'SYNTAX_EXAM') {
      var summarySheet = getOrCreateSheet(ss, 'Exam_Summary', [
        'Timestamp', 'Date', 'Time', 'Student_ID', 'Group_Type', 'Pre_Score', 'Post_Score', 'Duration_Sec'
      ]);
      
      var duration = (data.endTime - data.startTime) / 1000;
      var formattedDate = Utilities.formatDate(timestamp, ss.getSpreadsheetTimeZone(), "yyyy-MM-dd");
      var formattedTime = Utilities.formatDate(timestamp, ss.getSpreadsheetTimeZone(), "HH:mm:ss");

      // Log Summary
      summarySheet.appendRow([
        timestamp,
        formattedDate,
        formattedTime,
        data.studentId,
        data.groupType,
        data.preScore,
        data.postScore,
        duration
      ]);

      // Log Details (Question by Question)
      var detailsSheet = getOrCreateSheet(ss, 'Exam_Details', [
        'Timestamp', 'Student_ID', 'Group_Type', 'Question_ID', 'Stage', 'Is_Correct', 'Selected_Answer', 'Latency_ms'
      ]);

      if (data.details && data.details.length > 0) {
        var detailRows = data.details.map(function(d) {
          return [
            timestamp,
            data.studentId,
            data.groupType,
            d.id,
            d.stage,
            d.isCorrect,
            d.selectedOption,
            d.latency
          ];
        });
        
        // Write all detail rows at once for speed
        detailsSheet.getRange(detailsSheet.getLastRow() + 1, 1, detailRows.length, detailRows[0].length)
          .setValues(detailRows);
      }
    } 
    
    // 3. Handle Workbook Data
    else if (data.type === 'WORKBOOK') {
      var wbSheet = getOrCreateSheet(ss, 'Workbook_Progress', [
        'Timestamp', 'Date', 'Student_ID', 'Lesson_Completed'
      ]);
      
      var formattedDate = Utilities.formatDate(timestamp, ss.getSpreadsheetTimeZone(), "yyyy-MM-dd");
      
      wbSheet.appendRow([
        timestamp,
        formattedDate,
        data.studentId,
        data.lesson
      ]);
    }

    // Return Success
    return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return Error
    return ContentService.createTextOutput(JSON.stringify({status: 'error', message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Helper to get a sheet or create it if it doesn't exist.
 * Also sets up the header row if creating a new sheet.
 */
function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
  }
  return sheet;
}
