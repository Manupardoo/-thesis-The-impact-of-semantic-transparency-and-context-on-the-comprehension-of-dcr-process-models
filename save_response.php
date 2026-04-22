<?php
require_once "db.php";
header("Content-Type: application/json; charset=utf-8");

$raw  = file_get_contents("php://input");
$data = json_decode($raw, true);

function pick(array $data, array $keys, $default = null, bool $required = false) {
  foreach ($keys as $k) if (isset($data[$k])) return $data[$k];
  if ($required) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Missing " . $keys[0]]);
    exit;
  }
  return $default;
}

function get_int_range(array $data, array $keys, int $min, int $max): int {
  $v = (int)pick($data, $keys, null, true);
  if ($v < $min || $v > $max) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Invalid {$keys[0]} ($min..$max)"]);
    exit;
  }
  return $v;
}

if (!$data) {
  http_response_code(400);
  echo json_encode(["ok" => false, "error" => "Bad JSON"]);
  exit;
}

$participant_id = (int)pick($data, ["participant_id","participantid"], null, true);
$type = (string)pick($data, ["type"], null, true);

try {
  if ($type === "closed") {

    $stmt = $pdo->prepare("
      INSERT INTO responses_closed
      (participant_id, item_id, notation, image_path, statement_text, answer, rt_ms, rt_screen1_ms, rt_screen2_ms, difficulty)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
      $participant_id,
      (string)pick($data, ["item_id","itemid"], ""),
      (string)pick($data, ["notation"], ""),
      (string)pick($data, ["image_path","imagepath"], ""),
      (string)pick($data, ["statement_text","statementtext"], ""),
      (string)pick($data, ["answer"], ""),
      pick($data, ["rt_ms","rtms"], null),
      pick($data, ["rt_screen1_ms"], null),   // ← new
      pick($data, ["rt_screen2_ms"], null),   // ← new
      pick($data, ["difficulty"], null),
    ]);

  } elseif ($type === "tlx") {

    $session_id  = (int)pick($data, ["session_id","sessionid"], $participant_id);
    $notation_id = get_int_range($data, ["notation_id","notationid"], 1, 32767);

    $mental      = get_int_range($data, ["mental_demand","mentaldemand"], 0, 7);
    $physical    = get_int_range($data, ["physical_demand","physicaldemand"], 0, 7);
    $temporal    = get_int_range($data, ["temporal_demand","temporaldemand"], 0, 7);
    $performance = get_int_range($data, ["performance"], 0, 7);
    $effort      = get_int_range($data, ["effort"], 0, 7);
    $frustration = get_int_range($data, ["frustration"], 0, 7);

    // Use YOUR TLX table name here:
    $stmt = $pdo->prepare("
      INSERT INTO tlx_response
      (session_id, notation_id, mental_demand, physical_demand, temporal_demand, performance, effort, frustration)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([$session_id, $notation_id, $mental, $physical, $temporal, $performance, $effort, $frustration]);

  } else {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Unknown type"]);
    exit;
  }

  echo json_encode(["ok" => true]);

} catch (Exception $e) {
  http_response_code(500);
  echo json_encode(["ok" => false, "error" => "DB error"]);
}
