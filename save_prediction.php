<?php
$filename = "predictions.json";

if (!file_exists($filename)) {
  file_put_contents($filename, json_encode(["boy" => 0, "girl" => 0]));
}

$data = json_decode(file_get_contents($filename), true);
$prediction = $_POST["prediction"] ?? "";

if ($prediction === "boy" || $prediction === "girl") {
  $data[$prediction]++;
  file_put_contents($filename, json_encode($data));
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false]);
}
?>
