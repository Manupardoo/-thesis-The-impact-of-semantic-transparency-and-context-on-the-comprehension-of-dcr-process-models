<?php
$participantid = isset($_GET['participantid']) ? (int)$_GET['participantid'] : 0;

$tlxUrl = ($participantid > 0)
  ? "tlx.php?participantid=$participantid"
  : "tlx.php";
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="stylesheet" href="style.css" />
  <title>Finished</title>
</head>
<body>
  <div class="container">
    <div class="card">
      <h2>Thank you!</h2>
      <p>You have completed the questionnaire.</p>

      <a class="btn" href="<?= htmlspecialchars($tlxUrl) ?>">Go to TLX</a>
    </div>
  </div>
</body>
</html>
