<?php
$guesses = ['boy' => 0, 'girl' => 0];
$guessFile = 'predictions.json';
if (file_exists($guessFile)) {
    $guesses = json_decode(file_get_contents($guessFile), true);
}
$total = $guesses['boy'] + $guesses['girl'];
$boyPercent = $total ? round(($guesses['boy'] / $total) * 100) : 0;
$girlPercent = $total ? round(($guesses['girl'] / $total) * 100) : 0;
$messageFile = 'messages.txt';
$messages = file_exists($messageFile) ? file($messageFile) : [];
?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Admin View</title>
  <style>
    body { font-family: sans-serif; padding: 2rem; background: #fff; color: #333; max-width: 800px; margin: auto; }
    h1, h2 { text-align: center; }
    .stats { display: flex; justify-content: space-around; margin: 2rem 0; font-size: 1.5rem; }
    .message { background: #f0f0f0; border-left: 4px solid pink; padding: 1rem; margin: 1rem 0; }
    .timestamp { font-size: 0.85rem; color: #777; }
    @media print { body { background: white; color: black; } .message { border-color: black; } }
  </style>
</head>
<body>
  <h1>👶 Gender Reveal Admin View</h1>
  <h2>Prediction Summary</h2>
  <div class="stats">
    <div>💙 Boy: <?= $guesses['boy'] ?> (<?= $boyPercent ?>%)</div>
    <div>💖 Girl: <?= $guesses['girl'] ?> (<?= $girlPercent ?>%)</div>
  </div>
  <h2>Messages</h2>
  <?php foreach ($messages as $line): ?>
    <div class="message">
      <?php preg_match('/^\[(.*?)\]\s(.+)$/', $line, $parts); ?>
      <div class="timestamp"><?= $parts[1] ?? '' ?></div>
      <div><?= htmlspecialchars($parts[2] ?? $line) ?></div>
    </div>
  <?php endforeach; ?>
</body>
</html>
