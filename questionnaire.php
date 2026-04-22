<?php
require_once "db.php";

$pcode = isset($_POST["participant_code"]) ? trim($_POST["participant_code"]) : "";

$age_range = isset($_POST["age_range"]) ? trim($_POST["age_range"]) : "";
$field_of_study = isset($_POST["field_of_study"]) ? trim($_POST["field_of_study"]) : "";
$prior_experience = isset($_POST["prior_experience"]) ? trim($_POST["prior_experience"]) : "";
$vision_correction = isset($_POST["vision_correction"]) ? trim($_POST["vision_correction"]) : "";

if ($pcode === "") {
  header("Location: index.html");
  exit;
}

$stmt = $pdo->prepare("SELECT id FROM participants WHERE participant_code = ?");
$stmt->execute([$pcode]);
$row = $stmt->fetch();

if ($row) {
  $participant_id = (int)$row["id"];
  $upd = $pdo->prepare("
    UPDATE participants
    SET age_range = ?, field_of_study = ?, prior_experience = ?, vision_correction = ?
    WHERE id = ?
  ");
  $upd->execute([$age_range, $field_of_study, $prior_experience, $vision_correction, $participant_id]);
} else {
  $ins = $pdo->prepare("
    INSERT INTO participants
    (participant_code, age_range, field_of_study, prior_experience, vision_correction)
    VALUES (?, ?, ?, ?, ?)
  ");
  $ins->execute([$pcode, $age_range, $field_of_study, $prior_experience, $vision_correction]);
  $participant_id = (int)$pdo->lastInsertId();
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="stylesheet" href="style.css" />
  <title>Questionnaire</title>
</head>

<body class="page-questionnaire">

  <div class="container">
    <div class="topbar">
      <div>
        <h2>Questionnaire - DCR Graphs</h2>
        <p class="hint">
          Participant: <strong><?= htmlspecialchars($pcode) ?></strong>
        </p>
      </div>
      <div class="progress" id="progress">0 / 27</div>
    </div>

    <div class="card">

      <!-- ================================================
           SCREEN 1 — DCR graph + statement + True/False/IDK
           ================================================ -->
      <div id="screen1">
        <div class="qMain">
          <div id="trialType" class="badge">Closed</div>

          <div id="imageWrap" class="imageWrap">
            <img id="graphImg" alt="DCR graph" />
          </div>

          <div id="statement" class="statement"></div>

          <div id="closedButtons" class="btnRow">
            <button class="btn" data-answer="TRUE"  type="button">True</button>
            <button class="btn" data-answer="FALSE" type="button">False</button>
            <button class="btn" data-answer="IDK"   type="button">I don't know</button>
          </div>

          <div class="footerRow" style="margin-top: 24px;">
            <button class="btn primary" id="continueToGraphBtn" type="button" disabled>Continue →</button>
          </div>

          <div class="footerRow">
            <span class="hint" id="status"></span>
          </div>
        </div>
      </div><!-- /screen1 -->

      <!-- ================================================
           SCREEN 2 — DCR graph + difficulty + Next Question
           ================================================ -->
      <div id="screen2" style="display:none;">
        <div class="qLayout">

          <!-- LEFT: graph again -->
          <div class="qMain">
            <div id="imageWrap2" class="imageWrap">
              <img id="graphImg2" alt="DCR graph" />
            </div>
          </div>

          <!-- RIGHT: difficulty + next -->
          <aside class="qSide">
            <div id="difficultyWrap" class="difficultyPanel">
              <div class="label">How difficult was this question?</div>

              <div class="difficultyOptions" id="difficultyOptions">
                <label class="difficultyOption"><input type="radio" name="difficulty" value="1" /><span>1 - Very Easy</span></label>
                <label class="difficultyOption"><input type="radio" name="difficulty" value="2" /><span>2 - Easy</span></label>
                <label class="difficultyOption"><input type="radio" name="difficulty" value="3" /><span>3 - Somewhat Easy</span></label>
                <label class="difficultyOption"><input type="radio" name="difficulty" value="4" /><span>4 - Neutral</span></label>
                <label class="difficultyOption"><input type="radio" name="difficulty" value="5" /><span>5 - Somewhat Difficult</span></label>
                <label class="difficultyOption"><input type="radio" name="difficulty" value="6" /><span>6 - Difficult</span></label>
                <label class="difficultyOption"><input type="radio" name="difficulty" value="7" /><span>7 - Very Difficult</span></label>
              </div>

              <div class="btnRow" style="margin-top:12px;">
                <button class="btn primary" id="nextBtn" type="button" disabled>Next Question</button>
              </div>
            </div>
          </aside>

        </div>
      </div><!-- /screen2 -->



    </div><!-- /card -->
    


    <!-- BREAK SCREEN (outside the card, unchanged) -->
    <div id="breakWrap" style="display:none;">
      <div class="card" style="margin-top:16px;">
        <div class="statement" id="breakText">Break time.</div>
        <div class="btnRow">
          <button class="btn primary" id="continueBtn" type="button">Continue</button>
        </div>
      </div>
    </div>
 </div><!-- /container -->
  <script>
    window.PARTICIPANTID = <?= (int)$participant_id ?>;
  </script>
  <script src="questionnaire.js"></script>

</body>
</html>
