
/**
 * Google Apps Script for HSK1ReviewWithJoy (Robust Debug Version)
 * 
 * Instructions:
 * 1. Open Google Sheet > Extensions > Apps Script.
 * 2. Paste this code.
 * 3. IMPORTANT: Deploy as a *NEW* deployment to get a FRESH URL (see step 2 in chat).
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var timestamp = new Date();
  
  // 1. Emergency Logging (Create Raw_Logs sheet first)
  // This helps us verify if the request even reached Google.
  var rawSheet = getOrCreateSheet(ss, 'Raw_Logs', ['Timestamp', 'Status', 'Data_Preview']);

  try {
    // Check if event object exists
    if (!e || !e.postData || !e.postData.contents) {
      rawSheet.appendRow([timestamp, 'Error', 'No postData received']);
      return ContentService.createTextOutput(JSON.stringify({status: 'error', message: 'No data'}))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var jsonString = e.postData.contents;
    // Log that we received something (truncate if too long)
    rawSheet.appendRow([timestamp, 'Received', jsonString.substring(0, 100) + '...']);

    var data = JSON.parse(jsonString);
    var formattedDate = Utilities.formatDate(timestamp, ss.getSpreadsheetTimeZone(), "yyyy-MM-dd");

    // 0. Handle PING (Debug Test)
    if (data.type === 'PING') {
       var debugSheet = getOrCreateSheet(ss, 'Debug_Logs', ['Timestamp', 'Message', 'Status']);
       debugSheet.appendRow([timestamp, data.message, 'Success']);
    }

    // 2. Handle Syntax Exam Data
    else if (data.type === 'SYNTAX_EXAM') {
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
    
    // 3. Handle Workbook Data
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
    // Log the actual error to Raw_Logs
    rawSheet.appendRow([timestamp, 'CRITICAL ERROR', error.toString()]);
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
