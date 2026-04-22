<?php
require_once "db.php";

$participant_id = isset($_GET["participant_id"]) ? (int)$_GET["participant_id"] : 0;
if ($participant_id <= 0) { http_response_code(400); exit("bad participant"); }

header("Content-Type: text/csv; charset=utf-8");
header("Content-Disposition: attachment; filename=responses_closed_p{$participant_id}.csv");

$out = fopen("php://output", "w");

// header row
fputcsv($out, ["participant_id","item_id","notation","image_path","statement_text","answer","difficulty","rt_ms","created_at"]);

$stmt = $pdo->prepare("
  SELECT participant_id, item_id, notation, image_path, statement_text, answer, difficulty, rt_ms, created_at
  FROM responses_closed
  WHERE participant_id = ?
  ORDER BY id ASC
");
$stmt->execute([$participant_id]);

while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
  fputcsv($out, $row);
}

fclose($out);
