
/**
 * Google Apps Script for HSK1ReviewWithJoy
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Go to Extensions > Apps Script.
 * 3. Paste this code into Code.gs (Delete old code).
 * 4. IMPORTANT: Click "Deploy" > "Manage deployments".
 * 5. Click the "Edit" (pencil) icon.
 * 6. *** CRITICAL STEP ***: In the "Version" dropdown, select "New version".
 * 7. Ensure "Execute as" is "Me" and "Who has access" is "Anyone".
 * 8. Click "Deploy".
 * 9. Verify the URL ends in "/exec".
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var jsonString = e.postData.contents;
    var data = JSON.parse(jsonString);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var timestamp = new Date();
    var formattedDate = Utilities.formatDate(timestamp, ss.getSpreadsheetTimeZone(), "yyyy-MM-dd");

    // 0. Handle PING (Debug Test)
    if (data.type === 'PING') {
       var debugSheet = getOrCreateSheet(ss, 'Debug_Logs', ['Timestamp', 'Message', 'Status']);
       debugSheet.appendRow([timestamp, data.message, 'Success']);
       return ContentService.createTextOutput(JSON.stringify({status: 'success', type: 'ping'}))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // 1. Handle Syntax Exam Data
    if (data.type === 'SYNTAX_EXAM') {
      var summarySheet = getOrCreateSheet(ss, 'Exam_Summary', [
        'Timestamp', 'Date', 'Time', 'Student_ID', 'Group_Type', 'Pre_Score', 'Post_Score', 'Duration_Sec'
      ]);
      
      var duration = (data.endTime - data.startTime) / 1000;
      var formattedTime = Utilities.formatDate(timestamp, ss.getSpreadsheetTimeZone(), "HH:mm:ss");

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
        detailsSheet.getRange(detailsSheet.getLastRow() + 1, 1, detailRows.length, detailRows[0].length)
          .setValues(detailRows);
      }
    } 
    
    // 2. Handle Workbook Data
    else if (data.type === 'WORKBOOK') {
      var wbSheet = getOrCreateSheet(ss, 'Workbook_Progress', [
        'Timestamp', 'Date', 'Student_ID', 'Lesson_Completed'
      ]);
      
      wbSheet.appendRow([
        timestamp,
        formattedDate,
        data.studentId,
        data.lesson
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({status: 'error', message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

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
