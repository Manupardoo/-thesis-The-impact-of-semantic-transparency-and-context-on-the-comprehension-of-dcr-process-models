<?php
require_once "db.php";
$participantid = isset($_GET['participantid']) ? (int)$_GET['participantid'] : 0;
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="stylesheet" href="style.css" />
  <title>NASA TLX (0–7)</title>

  <style>
    /* Small extras to match your questionnaire layout */
    .scaleRow { display:grid; grid-template-columns: 220px 1fr; gap:12px; align-items:center; margin:14px 0; }
    .scaleLabel { font-weight:600; }
    .scale { display:grid; grid-template-columns: repeat(8, 56px); gap:8px; }
    .opt { display:grid; justify-items:center; border:1px solid #ccc; padding:10px 0; border-radius:8px; background:#fff; }
    .opt input { transform: scale(1.2); }
    .examples { display:grid; grid-template-columns: repeat(2, 1fr); gap:12px; margin:12px 0 6px; }
    .examples img { width:200%; height: 200px;; border:1px solid #ddd; border-radius:10px; background:#fff; }
    .err { color:#b00020; margin:10px 0; }
    .tlxTop { display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; }
    .badge { display:inline-block; padding:6px 10px; border-radius:999px; background:#eee; font-weight:600; }
    .scaleRow { display:grid; grid-template-columns: 220px 1fr; gap:4px 12px; align-items:start; margin:14px 0; }
    .scaleDesc { font-size:0.8rem; color:#666; grid-column: 1; margin-top:2px; }

  </style>
</head>

<body class="page-tlx">

  <div class="container">
    <div class="card">
      <div class="tlxTop">
        <h2 style="margin:0">NASA TLX (0–7)</h2>
        <div class="badge" id="progress">Notation 1 / 3</div>
      </div>

      <?php if ($participantid <= 0): ?>
        <p class="err">Missing participantid. Open TLX from the Finish page (after the questionnaire).</p>
        <a class="btn" href="index.html">Back to start</a>
      <?php else: ?>
        <p class="hint">Participant: <strong><?php echo htmlspecialchars((string)$participantid); ?></strong></p>

        <div class="badge" id="notationName">Notation 1</div>
        <div class="examples" id="examples">
          <img id="ex1" src="" alt="Notation example" />
        </div>


        <div id="err" class="err"></div>

        <form id="tlxForm">
          <input type="hidden" id="participantid" value="<?php echo (int)$participantid; ?>" />
          <input type="hidden" id="notationid" value="1" />

          <!-- Names MUST match save_response.php TLX keys: mentaldemand, physicaldemand, temporaldemand, performance, effort, frustration -->
           <div class="scaleRow">
        <div class="scaleLabel">Mental demand</div>
        <div class="scale" data-name="mentaldemand"></div>
        <div class="scaleDesc">How mentally demanding was the task?</div>
      </div>

      <div class="scaleRow">
        <div class="scaleLabel">Physical demand</div>
        <div class="scale" data-name="physicaldemand"></div>
        <div class="scaleDesc">How physically demanding was the task?</div>
      </div>

      <div class="scaleRow">
        <div class="scaleLabel">Temporal demand</div>
        <div class="scale" data-name="temporaldemand"></div>
        <div class="scaleDesc">How hurried or rushed was the pace of the task?</div>
      </div>

      <div class="scaleRow">
        <div class="scaleLabel">Performance</div>
        <div class="scale" data-name="performance"></div>
        <div class="scaleDesc">How successful were you in accomplishing the task?</div>
      </div>

      <div class="scaleRow">
        <div class="scaleLabel">Effort</div>
        <div class="scale" data-name="effort"></div>
        <div class="scaleDesc">How hard did you have to work to accomplish the task?</div>
      </div>

      <div class="scaleRow">
        <div class="scaleLabel">Frustration</div>
        <div class="scale" data-name="frustration"></div>
        <div class="scaleDesc">How insecure, discouraged, irritated, or annoyed were you?</div>
      </div>


          <div class="btnRow">
            <button class="btn primary" id="nextBtn" type="submit">Save & Next</button>
          </div>
        </form>

        <script>
          window.PARTICIPANTID = <?php echo (int)$participantid; ?>;
        </script>
        <script src="tlx.js"></script>
      <?php endif; ?>
    </div>
  </div>
</body>
</html>
